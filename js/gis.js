/**
 * HeritageGIS — Chuẩn hóa dữ liệu không gian, hệ quy chiếu & phân tích GIS
 * Hỗ trợ:
 * - Chuẩn dữ liệu OGC: GeoJSON (RFC 7946), KML 2.2, WKT (Well-Known Text)
 * - Hệ quy chiếu (CRS): WGS 84 (EPSG:4326 - DD & DMS), Web Mercator (EPSG:3857), UTM Zone 49N (EPSG:32649)
 * - Phân tích không gian: Đo khoảng cách trắc địa (Haversine), đo diện tích đa giác cầu, phân tích vùng đệm (Buffer)
 */
(function (global) {
  'use strict';

  var EARTH_RADIUS = 6371008.8; // m (WGS84 mean radius)
  var MERCATOR_R = 6378137.0;

  function toRad(deg) {
    return (deg * Math.PI) / 180;
  }

  function toDeg(rad) {
    return (rad * 180) / Math.PI;
  }

  function formatNumber(num, decimals) {
    return Number(num).toFixed(decimals);
  }

  function latLngToDMS(lat, lng) {
    function conv(val, pos, neg) {
      var dir = val >= 0 ? pos : neg;
      var abs = Math.abs(val);
      var d = Math.floor(abs);
      var mFloat = (abs - d) * 60;
      var m = Math.floor(mFloat);
      var s = ((mFloat - m) * 60).toFixed(2);
      return d + '°' + String(m).padStart(2, '0') + "'" + String(s).padStart(5, '0') + '"' + dir;
    }
    return conv(lat, 'N', 'S') + ', ' + conv(lng, 'E', 'W');
  }

  function latLngToEPSG3857(lat, lng) {
    var clampedLat = Math.max(-85.05112878, Math.min(85.05112878, lat));
    var x = MERCATOR_R * toRad(lng);
    var y = MERCATOR_R * Math.log(Math.tan(Math.PI / 4 + toRad(clampedLat) / 2));
    return { x: x, y: y };
  }

  /**
   * Chuyển đổi WGS84 (EPSG:4326) sang UTM Zone 49N (EPSG:32649, kinh tuyến trục 111°Đ)
   */
  function latLngToUTM49N(lat, lng) {
    var a = 6378137.0;
    var f = 1 / 298.257223563;
    var k0 = 0.9996;
    var e2 = f * (2 - f);
    var ep2 = e2 / (1 - e2);

    var latRad = toRad(lat);
    var lngRad = toRad(lng);
    var lon0 = toRad(111.0); // Múi 49N: 108° - 114°Đ

    var N = a / Math.sqrt(1 - e2 * Math.sin(latRad) * Math.sin(latRad));
    var T = Math.tan(latRad) * Math.tan(latRad);
    var C = ep2 * Math.cos(latRad) * Math.cos(latRad);
    var A = Math.cos(latRad) * (lngRad - lon0);

    var M =
      a *
      ((1 - e2 / 4 - (3 * e2 * e2) / 64 - (5 * e2 * e2 * e2) / 256) * latRad -
        ((3 * e2) / 8 + (3 * e2 * e2) / 32 + (45 * e2 * e2 * e2) / 1024) * Math.sin(2 * latRad) +
        ((15 * e2 * e2) / 256 + (45 * e2 * e2 * e2) / 1024) * Math.sin(4 * latRad) -
        ((35 * e2 * e2 * e2) / 3072) * Math.sin(6 * latRad));

    var easting =
      500000 +
      k0 *
        N *
        (A +
          ((1 - T + C) * Math.pow(A, 3)) / 6 +
          ((5 - 18 * T + T * T + 72 * C - 58 * ep2) * Math.pow(A, 5)) / 120);

    var northing =
      k0 *
      (M +
        N *
          Math.tan(latRad) *
          ((A * A) / 2 +
            ((5 - T + 9 * C + 4 * C * C) * Math.pow(A, 4)) / 24 +
            ((61 - 58 * T + T * T + 600 * C - 330 * ep2) * Math.pow(A, 6)) / 720));

    if (lat < 0) northing += 10000000;

    return { easting: easting, northing: northing, zone: '49N' };
  }

  function haversineDistanceMeters(lat1, lng1, lat2, lng2) {
    var dLat = toRad(lat2 - lat1);
    var dLng = toRad(lng2 - lng1);
    var a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return EARTH_RADIUS * c;
  }

  function polylineLengthMeters(latlngs) {
    var total = 0;
    for (var i = 1; i < latlngs.length; i++) {
      total += haversineDistanceMeters(latlngs[i - 1][0], latlngs[i - 1][1], latlngs[i][0], latlngs[i][1]);
    }
    return total;
  }

  function polygonAreaSqMeters(latlngs) {
    if (!latlngs || latlngs.length < 3) return 0;
    var area = 0;
    var len = latlngs.length;
    for (var i = 0; i < len; i++) {
      var p1 = latlngs[i];
      var p2 = latlngs[(i + 1) % len];
      area += toRad(p2[1] - p1[1]) * (2 + Math.sin(toRad(p1[0])) + Math.sin(toRad(p2[0])));
    }
    return Math.abs((area * EARTH_RADIUS * EARTH_RADIUS) / 2.0);
  }

  function formatDistance(meters) {
    if (meters >= 1000) return (meters / 1000).toFixed(2) + ' km';
    return Math.round(meters) + ' m';
  }

  function formatArea(sqMeters) {
    if (sqMeters >= 1000000) return (sqMeters / 1000000).toFixed(2) + ' km²';
    if (sqMeters >= 10000) return (sqMeters / 10000).toFixed(2) + ' ha';
    return Math.round(sqMeters) + ' m²';
  }

  function createCirclePolygonCoords(lat, lng, radiusMeters, steps) {
    var n = steps || 48;
    var coords = [];
    var d = radiusMeters / EARTH_RADIUS;
    var lat1 = toRad(lat);
    var lng1 = toRad(lng);

    for (var i = 0; i <= n; i++) {
      var brng = (2 * Math.PI * i) / n;
      var lat2 = Math.asin(Math.sin(lat1) * Math.cos(d) + Math.cos(lat1) * Math.sin(d) * Math.cos(brng));
      var lng2 =
        lng1 +
        Math.atan2(
          Math.sin(brng) * Math.sin(d) * Math.cos(lat1),
          Math.cos(d) - Math.sin(lat1) * Math.sin(lat2)
        );
      coords.push([Number(toDeg(lng2).toFixed(6)), Number(toDeg(lat2).toFixed(6))]);
    }
    return [coords];
  }

  function findPointsWithinRadius(centerLat, centerLng, radiusMeters, points) {
    var out = [];
    (points || []).forEach(function (pt) {
      var dist = haversineDistanceMeters(centerLat, centerLng, pt.lat, pt.lng);
      if (dist <= radiusMeters) {
        out.push({ point: pt, distanceMeters: dist });
      }
    });
    out.sort(function (a, b) {
      return a.distanceMeters - b.distanceMeters;
    });
    return out;
  }

  function computeBBox(features) {
    var minLng = Infinity;
    var minLat = Infinity;
    var maxLng = -Infinity;
    var maxLat = -Infinity;

    function visitCoord(c) {
      if (typeof c[0] === 'number' && typeof c[1] === 'number') {
        if (c[0] < minLng) minLng = c[0];
        if (c[0] > maxLng) maxLng = c[0];
        if (c[1] < minLat) minLat = c[1];
        if (c[1] > maxLat) maxLat = c[1];
      } else if (Array.isArray(c)) {
        c.forEach(visitCoord);
      }
    }

    features.forEach(function (f) {
      if (f && f.geometry && f.geometry.coordinates) {
        visitCoord(f.geometry.coordinates);
      }
    });

    if (!isFinite(minLng)) return null;
    return [minLng, minLat, maxLng, maxLat];
  }

  function buildHeritageGeoJSON(points, heritages) {
    var heritageMap = {};
    (heritages || []).forEach(function (h) {
      heritageMap[h.id] = h;
    });

    var features = (points || []).map(function (pt) {
      var h = heritageMap[pt.heritageId] || {};
      return {
        type: 'Feature',
        id: pt.id,
        geometry: {
          type: 'Point',
          coordinates: [Number(pt.lng), Number(pt.lat)]
        },
        properties: {
          id: pt.id,
          name: pt.name,
          heritageId: pt.heritageId,
          heritageName: h.name || '',
          shortName: h.shortName || '',
          category: h.category || '',
          recognition: h.recognition || '',
          recognitionLevel: h.recognitionLevel || '',
          verificationStatus: h.verification ? h.verification.status : 'unknown',
          locality: pt.locality,
          summary: pt.summary,
          color: h.color || '#B43B27',
          crs: 'EPSG:4326',
          isCustom: !!pt.isCustom
        }
      };
    });

    var fc = {
      type: 'FeatureCollection',
      name: 'di-san-phi-vat-the-gia-lai-dong',
      crs: {
        type: 'name',
        properties: { name: 'urn:ogc:def:crs:OGC:1.3:CRS84' }
      },
      features: features
    };
    var bbox = computeBBox(features);
    if (bbox) fc.bbox = bbox;
    return fc;
  }

  function buildRoutesGeoJSON(routes, points) {
    var ptMap = {};
    (points || []).forEach(function (p) {
      ptMap[p.id] = p;
    });

    var features = [];
    (routes || []).forEach(function (route) {
      var coords = [];
      (route.pointIds || []).forEach(function (pid) {
        if (ptMap[pid]) coords.push([ptMap[pid].lng, ptMap[pid].lat]);
      });
      if (coords.length >= 2) {
        features.push({
          type: 'Feature',
          id: route.id,
          geometry: {
            type: 'LineString',
            coordinates: coords
          },
          properties: {
            id: route.id,
            name: route.name,
            duration: route.duration || '',
            audience: route.audience || '',
            description: route.description || ''
          }
        });
      }
    });

    return {
      type: 'FeatureCollection',
      name: 'tuyen-du-lich-di-san-gia-lai-dong',
      features: features
    };
  }

  /**
   * Vùng không gian văn hóa - hành chính tham chiếu khu vực Gia Lai Đông
   */
  function buildAdminZonesGeoJSON() {
    var zones = [
      {
        id: 'zone-hoai-nhon',
        name: 'Khu vực Hoài Nhơn',
        focus: 'Lễ hội Cầu ngư Tam Quan, Bài chòi ven biển',
        color: '#1F5E78',
        coords: [
          [108.92, 14.56],
          [109.12, 14.56],
          [109.14, 14.36],
          [108.90, 14.36],
          [108.92, 14.56]
        ]
      },
      {
        id: 'zone-phu-cat',
        name: 'Khu vực Phù Cát / Xuân An',
        focus: 'Làng nghề Nón ngựa Phú Gia',
        color: '#A67B2E',
        coords: [
          [108.92, 14.12],
          [109.22, 14.12],
          [109.22, 13.92],
          [108.92, 13.92],
          [108.92, 14.12]
        ]
      },
      {
        id: 'zone-tay-son',
        name: 'Khu vực Tây Sơn',
        focus: 'Võ cổ truyền Tây Sơn - Bình Định',
        color: '#2F6B4F',
        coords: [
          [108.76, 13.98],
          [109.00, 13.98],
          [109.00, 13.80],
          [108.76, 13.80],
          [108.76, 13.98]
        ]
      },
      {
        id: 'zone-an-nhon',
        name: 'Khu vực An Nhơn',
        focus: 'Cái nôi Tuồng Đào Tấn & Võ cổ truyền',
        color: '#6C3F78',
        coords: [
          [109.00, 13.94],
          [109.16, 13.94],
          [109.16, 13.82],
          [109.00, 13.82],
          [109.00, 13.94]
        ]
      },
      {
        id: 'zone-tuy-phuoc',
        name: 'Khu vực Tuy Phước',
        focus: 'Không gian Tuồng Đào Tấn & Bài chòi',
        color: '#7A5487',
        coords: [
          [109.10, 13.86],
          [109.24, 13.86],
          [109.24, 13.75],
          [109.10, 13.75],
          [109.10, 13.86]
        ]
      },
      {
        id: 'zone-quy-nhon',
        name: 'Khu vực Quy Nhơn',
        focus: 'Bài chòi Quảng trường, Lễ hội Cầu ngư, Trung tâm Võ',
        color: '#B43B27',
        coords: [
          [109.16, 13.80],
          [109.32, 13.80],
          [109.32, 13.68],
          [109.16, 13.68],
          [109.16, 13.80]
        ]
      }
    ];

    return {
      type: 'FeatureCollection',
      name: 'vung-tham-chieu-gia-lai-dong',
      features: zones.map(function (z) {
        return {
          type: 'Feature',
          id: z.id,
          geometry: {
            type: 'Polygon',
            coordinates: [z.coords]
          },
          properties: {
            id: z.id,
            name: z.name,
            focus: z.focus,
            color: z.color,
            note: 'Vùng không gian tham chiếu văn hóa (không phải ranh giới pháp lý)'
          }
        };
      })
    };
  }

  function toWKT(geometry) {
    if (!geometry || !geometry.type) return '';
    if (geometry.type === 'Point') {
      return 'POINT (' + geometry.coordinates[0] + ' ' + geometry.coordinates[1] + ')';
    }
    if (geometry.type === 'LineString') {
      return (
        'LINESTRING (' +
        geometry.coordinates
          .map(function (c) {
            return c[0] + ' ' + c[1];
          })
          .join(', ') +
        ')'
      );
    }
    if (geometry.type === 'Polygon') {
      return (
        'POLYGON ((' +
        geometry.coordinates[0]
          .map(function (c) {
            return c[0] + ' ' + c[1];
          })
          .join(', ') +
        '))'
      );
    }
    return '';
  }

  function escapeXml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  function toKML(geojson) {
    var features = (geojson && geojson.features) || [];
    var placemarks = features
      .map(function (f) {
        var props = f.properties || {};
        var name = escapeXml(props.name || f.id || 'Di sản');
        var desc = escapeXml(
          (props.heritageName ? props.heritageName + ' — ' : '') +
            (props.locality ? props.locality + '. ' : '') +
            (props.summary || props.description || '')
        );
        var geomXml = '';
        if (f.geometry && f.geometry.type === 'Point') {
          geomXml =
            '<Point><coordinates>' +
            f.geometry.coordinates[0] +
            ',' +
            f.geometry.coordinates[1] +
            ',0</coordinates></Point>';
        } else if (f.geometry && f.geometry.type === 'LineString') {
          geomXml =
            '<LineString><tessellate>1</tessellate><coordinates>' +
            f.geometry.coordinates
              .map(function (c) {
                return c[0] + ',' + c[1] + ',0';
              })
              .join(' ') +
            '</coordinates></LineString>';
        } else if (f.geometry && f.geometry.type === 'Polygon') {
          geomXml =
            '<Polygon><outerBoundaryIs><LinearRing><coordinates>' +
            f.geometry.coordinates[0]
              .map(function (c) {
                return c[0] + ',' + c[1] + ',0';
              })
              .join(' ') +
            '</coordinates></LinearRing></outerBoundaryIs></Polygon>';
        }
        return (
          '<Placemark>' +
          '<name>' +
          name +
          '</name>' +
          '<description>' +
          desc +
          '</description>' +
          geomXml +
          '</Placemark>'
        );
      })
      .join('\n    ');

    return (
      '<?xml version="1.0" encoding="UTF-8"?>\n' +
      '<kml xmlns="http://www.opengis.net/kml/2.2">\n' +
      '  <Document>\n' +
      '    <name>' +
      escapeXml((geojson && geojson.name) || 'Bản đồ Di sản Gia Lai Đông') +
      '</name>\n' +
      '    ' +
      placemarks +
      '\n  </Document>\n' +
      '</kml>'
    );
  }

  global.HeritageGIS = {
    latLngToDMS: latLngToDMS,
    latLngToEPSG3857: latLngToEPSG3857,
    latLngToUTM49N: latLngToUTM49N,
    haversineDistanceMeters: haversineDistanceMeters,
    polylineLengthMeters: polylineLengthMeters,
    polygonAreaSqMeters: polygonAreaSqMeters,
    formatDistance: formatDistance,
    formatArea: formatArea,
    formatNumber: formatNumber,
    createCirclePolygonCoords: createCirclePolygonCoords,
    findPointsWithinRadius: findPointsWithinRadius,
    buildHeritageGeoJSON: buildHeritageGeoJSON,
    buildRoutesGeoJSON: buildRoutesGeoJSON,
    buildAdminZonesGeoJSON: buildAdminZonesGeoJSON,
    toWKT: toWKT,
    toKML: toKML
  };
})(window);
