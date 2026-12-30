(function () {
  // Zigzag direnç çizici (yatay, dikey ve diyagonal destekli)
  function res(x1, y1, x2, y2, color, opts) {
    opts = opts || {};
    var dx = x2 - x1;
    var dy = y2 - y1;
    var len = Math.hypot(dx, dy);
    if (len < 1) return "";
    var ux = dx / len;
    var uy = dy / len;
    var nx = -uy;
    var ny = ux;
    var bodyLen = Math.min(opts.bodyLen || 48, len * 0.62);
    var amp = opts.amp || 7;
    var peaks = opts.peaks || 6;
    var lead = (len - bodyLen) / 2;
    var pts = [[x1, y1]];
    var sx = x1 + ux * lead;
    var sy = y1 + uy * lead;
    pts.push([sx, sy]);
    for (var i = 0; i < peaks; i++) {
      var t = (i + 0.5) / peaks;
      var sign = i % 2 === 0 ? 1 : -1;
      var px = sx + ux * (bodyLen * t) + nx * (amp * sign);
      var py = sy + uy * (bodyLen * t) + ny * (amp * sign);
      pts.push([px, py]);
    }
    var ex = x1 + ux * (lead + bodyLen);
    var ey = y1 + uy * (lead + bodyLen);
    pts.push([ex, ey]);
    pts.push([x2, y2]);

    var d = pts
      .map(function (p, idx) {
        return (idx === 0 ? "M" : "L") + p[0].toFixed(1) + "," + p[1].toFixed(1);
      })
      .join(" ");

    var labelHtml = "";
    if (opts.label) {
      var mx = (x1 + x2) / 2 + (opts.lx || 0);
      var my = (y1 + y2) / 2 + (opts.ly || 0);
      var anchor = opts.anchor || "middle";
      labelHtml =
        '<text x="' + mx.toFixed(1) + '" y="' + my.toFixed(1) +
        '" text-anchor="' + anchor + '" dominant-baseline="central" font-size="' + (opts.fs || 13) +
        '" font-weight="700" fill="var(--text)">' + opts.label + "</text>";
    }

    return (
      '<path d="' + d + '" fill="none" stroke="' + (color || "var(--devre)") +
      '" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>' + labelHtml
    );
  }

  function wire(x1, y1, x2, y2, w) {
    return (
      '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 +
      '" stroke="var(--text)" stroke-width="' + (w || 2.1) + '" stroke-linecap="round"/>'
    );
  }

  function dot(x, y, fill) {
    return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + (fill || "var(--text)") + '"/>';
  }

  function term(x, y, label, lx, ly, anchor) {
    var html =
      '<circle cx="' + x + '" cy="' + y + '" r="4.5" fill="var(--bg-elev)" stroke="var(--text)" stroke-width="2.2"/>';
    if (label) {
      html +=
        '<text x="' + (x + (lx || 0)) + '" y="' + (y + (ly || 0)) +
        '" text-anchor="' + (anchor || "middle") + '" dominant-baseline="central" font-size="14" font-weight="800" fill="var(--ag)">' +
        label + "</text>";
    }
    return html;
  }

  function vSource(cx, cy, r, label, lx, ly, horizontal) {
    var s =
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r +
      '" fill="var(--bg-elev)" stroke="var(--ag)" stroke-width="2.4"/>';
    if (horizontal) {
      s +=
        '<text x="' + (cx - r * 0.42) + '" y="' + cy + '" text-anchor="middle" dominant-baseline="central" font-size="15" font-weight="800" fill="var(--danger)">+</text>' +
        '<text x="' + (cx + r * 0.42) + '" y="' + cy + '" text-anchor="middle" dominant-baseline="central" font-size="16" font-weight="800" fill="var(--text-muted)">−</text>';
    } else {
      s +=
        '<text x="' + cx + '" y="' + (cy - r * 0.36) + '" text-anchor="middle" dominant-baseline="central" font-size="15" font-weight="800" fill="var(--danger)">+</text>' +
        '<text x="' + cx + '" y="' + (cy + r * 0.42) + '" text-anchor="middle" dominant-baseline="central" font-size="16" font-weight="800" fill="var(--text-muted)">−</text>';
    }
    if (label) {
      s +=
        '<text x="' + (cx + (lx || 0)) + '" y="' + (cy + (ly || 0)) +
        '" text-anchor="middle" dominant-baseline="central" font-size="13.5" font-weight="700" fill="var(--text)">' +
        label + "</text>";
    }
    return s;
  }

  function batteryV(cx, cy, label, lx, ly) {
    // Dikey pil sembolü (+ üstte)
    return (
      '<line x1="' + (cx - 16) + '" y1="' + (cy - 7) + '" x2="' + (cx + 16) + '" y2="' + (cy - 7) + '" stroke="var(--ag)" stroke-width="2.6"/>' +
      '<line x1="' + (cx - 9) + '" y1="' + (cy + 7) + '" x2="' + (cx + 9) + '" y2="' + (cy + 7) + '" stroke="var(--danger)" stroke-width="3.4"/>' +
      '<text x="' + (cx - 21) + '" y="' + (cy - 14) + '" text-anchor="middle" font-size="12" font-weight="800" fill="var(--danger)">+</text>' +
      '<text x="' + (cx - 21) + '" y="' + (cy + 14) + '" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text-muted)">−</text>' +
      (label
        ? '<text x="' + (cx + (lx || 0)) + '" y="' + (cy + (ly || 0)) + '" text-anchor="middle" dominant-baseline="central" font-size="13.5" font-weight="700" fill="var(--text)">' + label + "</text>"
        : "")
    );
  }

  function batteryH(cx, cy, label, lx, ly) {
    // Yatay pil sembolü (+ solda)
    return (
      '<line x1="' + (cx - 6) + '" y1="' + (cy - 16) + '" x2="' + (cx - 6) + '" y2="' + (cy + 16) + '" stroke="var(--text)" stroke-width="2.6"/>' +
      '<line x1="' + (cx + 6) + '" y1="' + (cy - 9) + '" x2="' + (cx + 6) + '" y2="' + (cy + 9) + '" stroke="var(--text)" stroke-width="3.4"/>' +
      '<text x="' + (cx - 14) + '" y="' + (cy + 20) + '" text-anchor="middle" font-size="12" font-weight="800" fill="var(--danger)">+</text>' +
      '<text x="' + (cx + 14) + '" y="' + (cy + 20) + '" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text-muted)">−</text>' +
      (label
        ? '<text x="' + (cx + (lx || 0)) + '" y="' + (cy + (ly || 0)) + '" text-anchor="middle" dominant-baseline="central" font-size="13" font-weight="700" fill="var(--text)">' + label + "</text>"
        : "")
    );
  }

  function iSource(cx, cy, r, label, lx, ly, anchor) {
    var s =
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r +
      '" fill="var(--bg-elev)" stroke="var(--danger)" stroke-width="2.4"/>' +
      '<line x1="' + cx + '" y1="' + (cy + r * 0.55) + '" x2="' + cx + '" y2="' + (cy - r * 0.42) +
      '" stroke="var(--danger)" stroke-width="2.4"/>' +
      '<polygon points="' + cx + "," + (cy - r * 0.62) + " " + (cx - 5) + "," + (cy - r * 0.25) + " " + (cx + 5) + "," + (cy - r * 0.25) + '" fill="var(--danger)"/>';
    if (label) {
      s +=
        '<text x="' + (cx + (lx || 0)) + '" y="' + (cy + (ly || 0)) +
        '" text-anchor="' + (anchor || "middle") + '" dominant-baseline="central" font-size="13.5" font-weight="700" fill="var(--text)">' +
        label + "</text>";
    }
    return s;
  }

  function arrowH(x1, y, x2, label, ly) {
    var dir = x2 > x1 ? 1 : -1;
    var s =
      '<line x1="' + x1 + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" stroke="var(--ag)" stroke-width="2.2"/>' +
      '<polygon points="' + x2 + "," + y + " " + (x2 - dir * 8) + "," + (y - 4.5) + " " + (x2 - dir * 8) + "," + (y + 4.5) + '" fill="var(--ag)"/>';
    if (label) {
      s +=
        '<text x="' + ((x1 + x2) / 2) + '" y="' + (y + (ly || -13)) + '" text-anchor="middle" dominant-baseline="central" font-size="12.5" font-weight="700" fill="var(--ag)">' + label + "</text>";
    }
    return s;
  }

  function svgWrap(w, h, inner, label) {
    return (
      '<svg class="circuit-svg" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' +
      (label || "Devre şeması") + '" xmlns="http://www.w3.org/2000/svg">' + inner + "</svg>"
    );
  }

  function renderSvg(key) {
    switch (key) {
      case "h9-parallel-12v": {
        var s =
          wire(95, 42, 345, 42) +
          wire(95, 168, 345, 168) +
          wire(95, 42, 95, 98) +
          wire(95, 112, 95, 168) +
          batteryV(95, 105, "12 V", -48, 0) +
          res(225, 42, 225, 168, "var(--devre)", { label: "R₁ = 3 Ω", lx: -40, ly: 0, anchor: "end" }) +
          res(345, 42, 345, 168, "var(--devre)", { label: "R₂ = 4 Ω", lx: -34, ly: 0, anchor: "end" }) +
          dot(225, 42, "var(--ag)") +
          dot(225, 168, "var(--danger)");
        return svgWrap(410, 200, s, "12 V paralel R1=3Ω ve R2=4Ω devresi");
      }

      case "h10-u1": {
        var top =
          '<text x="20" y="24" font-size="12" font-weight="700" fill="var(--text-muted)">Devre (a)</text>' +
          wire(48, 92, 95, 92) +
          wire(95, 42, 95, 142) +
          wire(265, 42, 265, 142) +
          wire(265, 92, 312, 92) +
          res(95, 42, 265, 42, "var(--danger)", { label: "3 kΩ", ly: -18 }) +
          res(95, 92, 265, 92, "var(--danger)", { label: "3 kΩ", ly: -18 }) +
          res(95, 142, 265, 142, "var(--danger)", { label: "3 kΩ", ly: -18 }) +
          term(48, 92) +
          term(312, 92);

        var bot =
          '<text x="20" y="190" font-size="12" font-weight="700" fill="var(--text-muted)">Devre (b)</text>' +
          wire(48, 240, 95, 240) +
          wire(95, 210, 95, 270) +
          wire(265, 210, 265, 270) +
          wire(265, 240, 312, 240) +
          res(95, 210, 265, 210, "var(--devre)", { label: "4 kΩ", ly: -18 }) +
          res(95, 270, 265, 270, "var(--devre)", { label: "1 kΩ", ly: -18 }) +
          term(48, 240) +
          term(312, 240);

        return svgWrap(360, 300, top + bot, "Üç paralel 3 kΩ ve iki paralel 4 kΩ - 1 kΩ devreleri");
      }

      case "h10-u2": {
        var s =
          wire(110, 36, 365, 36) +
          wire(110, 174, 365, 174) +
          wire(110, 36, 110, 81) +
          wire(110, 129, 110, 174) +
          vSource(110, 105, 24, "9 V", -46, 0) +
          res(205, 36, 205, 174, "var(--devre)", { label: "2 kΩ", lx: -28, ly: 0, anchor: "end" }) +
          res(285, 36, 285, 174, "var(--devre)", { label: "3 kΩ", lx: -28, ly: 0, anchor: "end" }) +
          res(365, 36, 365, 174, "var(--devre)", { label: "6 kΩ", lx: -28, ly: 0, anchor: "end" }) +
          dot(205, 36, "var(--ag)") + dot(205, 174, "var(--ag)") +
          dot(285, 36, "var(--ag)") + dot(285, 174, "var(--ag)");
        return svgWrap(420, 205, s, "9 V kaynaklı 2 kΩ, 3 kΩ, 6 kΩ paralel devre");
      }

      case "h10-u3": {
        var s =
          wire(60, 44, 350, 44) +
          wire(60, 176, 350, 176) +
          res(160, 44, 160, 176, "var(--devre)", { label: "1 kΩ", lx: -22, ly: 0, anchor: "end" }) +
          res(255, 44, 255, 176, "var(--devre)", { label: "1.5 kΩ", lx: -22, ly: 0, anchor: "end" }) +
          res(350, 44, 350, 176, "var(--devre)", { label: "2.5 kΩ", lx: -22, ly: 0, anchor: "end" }) +
          dot(160, 44) + dot(160, 176) +
          dot(255, 44) + dot(255, 176) +
          term(60, 44) +
          term(60, 176) +
          '<text x="60" y="24" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--danger)">+5 V</text>' +
          '<text x="60" y="156" text-anchor="middle" font-size="13.5" font-weight="800" fill="var(--ag)">−5 V</text>';
        return svgWrap(410, 205, s, "+5 V ve -5 V arası paralel 1 kΩ, 1.5 kΩ, 2.5 kΩ devre");
      }

      case "h10-u4": {
        var s =
          wire(95, 42, 275, 42) +
          wire(95, 178, 275, 178) +
          arrowH(102, 58, 148, "1 A", 16) +
          res(185, 42, 185, 178, "var(--primary)", { label: "30 Ω", lx: -22, ly: 0, anchor: "end" }) +
          res(275, 42, 275, 178, "var(--primary)", { label: "15 Ω", lx: 22, ly: 0, anchor: "start" }) +
          dot(185, 42, "var(--devre)") +
          dot(185, 178, "var(--devre)") +
          term(95, 42) +
          term(95, 178);
        return svgWrap(380, 210, s, "1 A girişli paralel 30 Ω ve 15 Ω devre");
      }

      case "h10-u5": {
        var s =
          wire(60, 56, 105, 56) +
          res(105, 56, 210, 56, "var(--text)", { label: "R₁", ly: -19 }) +
          wire(210, 56, 255, 56) +
          res(255, 56, 360, 56, "var(--text)", { label: "R₂ = 4 Ω", ly: -19 }) +
          wire(360, 56, 405, 56) +
          wire(405, 56, 405, 154) +
          wire(60, 56, 60, 154) +
          wire(60, 154, 215, 154) +
          wire(250, 154, 405, 154) +
          batteryH(232, 154, "V = 14 volt", 0, -24) +
          arrowH(142, 140, 102, "i", -11) +
          // Voltmetre R2 uçlarına paralel
          wire(260, 56, 260, 106) +
          wire(260, 106, 290, 106) +
          wire(326, 106, 356, 106) +
          wire(356, 56, 356, 106) +
          '<circle cx="308" cy="106" r="18" fill="var(--bg-elev)" stroke="var(--ag)" stroke-width="2.2"/>' +
          '<text x="308" y="106" text-anchor="middle" dominant-baseline="central" font-size="14" font-weight="800" fill="var(--ag)">V</text>' +
          dot(260, 56) + dot(356, 56);
        return svgWrap(450, 195, s, "Seri R1 ve R2=4Ω devresi, R2 üzerinde voltmetre");
      }

      case "h10-u6": {
        var s =
          wire(110, 46, 345, 46) +
          wire(110, 114, 345, 114) +
          res(165, 46, 290, 46, "var(--danger)", { label: "R₁ = 3 Ω", ly: -19 }) +
          res(165, 114, 290, 114, "var(--danger)", { label: "R₂ = 6 Ω", ly: -19 }) +
          arrowH(132, 58, 162, "i₁", 12) +
          arrowH(132, 126, 162, "i₂", 13) +
          wire(110, 46, 110, 114) +
          wire(345, 46, 345, 114) +
          wire(110, 80, 62, 80) +
          wire(62, 80, 62, 174) +
          wire(345, 80, 392, 80) +
          wire(392, 80, 392, 174) +
          wire(62, 174, 210, 174) +
          wire(244, 174, 392, 174) +
          batteryH(227, 174, "V = 18 volt", 0, 26) +
          arrowH(142, 160, 102, "i", -12) +
          dot(110, 80) + dot(345, 80) +
          '<text x="74" y="64" font-size="13" font-weight="700" fill="var(--text)">i</text>' +
          '<text x="356" y="64" font-size="13" font-weight="700" fill="var(--text)">i</text>';
        return svgWrap(440, 222, s, "18 V paralel R1=3Ω ve R2=6Ω devresi");
      }

      case "h10-u7": {
        var s =
          wire(58, 106, 95, 106) +
          wire(95, 46, 95, 166) +
          // Üst kol: 5 Ω + 3 Ω
          res(95, 46, 200, 46, "var(--danger)", { label: "5 Ω", ly: -19 }) +
          res(200, 46, 305, 46, "var(--danger)", { label: "3 Ω", ly: -19 }) +
          // Orta kol: 8 Ω
          wire(95, 106, 145, 106) +
          res(145, 106, 255, 106, "var(--danger)", { label: "8 Ω", ly: -19 }) +
          wire(255, 106, 305, 106) +
          // Alt kol: 8 Ω + 4 Ω
          res(95, 166, 200, 166, "var(--danger)", { label: "8 Ω", ly: -19 }) +
          res(200, 166, 305, 166, "var(--danger)", { label: "4 Ω", ly: -19 }) +
          wire(305, 46, 305, 166) +
          wire(305, 106, 345, 106) +
          term(58, 106, "K", -18, 0, "end") +
          term(345, 106, "L", 18, 0, "start");
        return svgWrap(400, 200, s, "K-L arası üç paralel kollu direnç devresi");
      }

      case "h10-u8": {
        var d1 =
          '<text x="20" y="28" font-size="12" font-weight="700" fill="var(--text-muted)">(1) Seri Bağlı</text>' +
          wire(55, 58, 100, 58) +
          res(100, 58, 185, 58, "var(--devre)", { label: "R1", ly: -17 }) +
          res(185, 58, 270, 58, "var(--devre)", { label: "R2", ly: -17 }) +
          res(270, 58, 355, 58, "var(--devre)", { label: "R3", ly: -17 }) +
          wire(355, 58, 400, 58) +
          term(55, 58) + term(400, 58);

        var d2 =
          '<text x="20" y="114" font-size="12" font-weight="700" fill="var(--text-muted)">(2) Paralel Bağlı</text>' +
          wire(55, 178, 130, 178) +
          wire(130, 138, 130, 218) +
          wire(325, 138, 325, 218) +
          wire(325, 178, 400, 178) +
          res(130, 138, 325, 138, "var(--devre)", { label: "R1", ly: -16 }) +
          res(130, 178, 325, 178, "var(--devre)", { label: "R2", ly: -16 }) +
          res(130, 218, 325, 218, "var(--devre)", { label: "R3", ly: -16 }) +
          dot(130, 178) + dot(325, 178) +
          term(55, 178) + term(400, 178);

        var d3 =
          '<text x="20" y="266" font-size="12" font-weight="700" fill="var(--text-muted)">(3) Karma Bağlı</text>' +
          wire(40, 316, 65, 316) +
          res(65, 316, 150, 316, "var(--devre)", { label: "R1", ly: -16 }) +
          wire(150, 316, 165, 316) +
          wire(165, 290, 165, 342) +
          wire(290, 290, 290, 342) +
          res(165, 290, 290, 290, "var(--devre)", { label: "R2", ly: -16 }) +
          res(165, 342, 290, 342, "var(--devre)", { label: "R3", ly: -16 }) +
          wire(290, 316, 305, 316) +
          res(305, 316, 390, 316, "var(--devre)", { label: "R4", ly: -16 }) +
          wire(390, 316, 415, 316) +
          dot(165, 316) + dot(290, 316) +
          term(40, 316) + term(415, 316);

        return svgWrap(455, 375, d1 + d2 + d3, "Sembolik seri, paralel ve karma devreler");
      }

      case "h10-u9": {
        var s =
          wire(110, 42, 110, 82) +
          wire(110, 130, 110, 170) +
          vSource(110, 106, 24, "5 V", -46, 0) +
          res(110, 42, 265, 42, "var(--devre)", { label: "1 kΩ", ly: -18 }) +
          wire(265, 42, 365, 42) +
          res(265, 42, 265, 170, "var(--devre)", { label: "2 kΩ", lx: -26, ly: 0, anchor: "end" }) +
          res(365, 42, 365, 170, "var(--devre)", { label: "3 kΩ", lx: -26, ly: 0, anchor: "end" }) +
          res(110, 170, 265, 170, "var(--devre)", { label: "4 kΩ", ly: 20 }) +
          wire(265, 170, 365, 170) +
          dot(265, 42, "var(--ag)") + dot(265, 170, "var(--ag)");
        return svgWrap(420, 212, s, "5 V kaynaklı 1 kΩ, 4 kΩ seri ve 2 kΩ || 3 kΩ karma devre");
      }

      case "h10-u10": {
        // Slayt 16 tam topolojisi: üst düğüm (245, 58), alt düğüm (245, 168)
        // Sol kol: 3 kΩ (düğüm solundan alt düğüme)
        // Orta kol: 6 kΩ (üst düğümden alt düğüme)
        // Sağ kol: 2 kΩ (üst düğümden sağ dıştan alt düğüme)
        // Akım kaynağı A↑: en solda, üst düğüm ve alt düğüme bağlı
        var s =
          // Kaynak hattı
          wire(78, 22, 245, 22) +
          wire(245, 22, 245, 58) +
          wire(78, 22, 78, 86) +
          wire(78, 134, 78, 204) +
          wire(78, 204, 245, 204) +
          wire(245, 168, 245, 204) +
          iSource(78, 110, 24, "A", -38, 0, "end") +
          // Sol direnç kolu (3 kΩ)
          res(130, 58, 245, 58, "var(--devre)", { label: "3 kΩ", ly: -19 }) +
          wire(130, 58, 130, 168) +
          wire(130, 168, 245, 168) +
          // Orta direnç kolu (6 kΩ)
          res(245, 58, 245, 168, "var(--devre)", { label: "6 kΩ", lx: -24, ly: 0, anchor: "end" }) +
          // Sağ direnç kolu (2 kΩ)
          res(245, 58, 360, 58, "var(--devre)", { label: "2 kΩ", ly: -19 }) +
          wire(360, 58, 360, 168) +
          wire(245, 168, 360, 168) +
          dot(245, 58, "var(--ag)") +
          dot(245, 168, "var(--ag)");
        return svgWrap(415, 225, s, "Akım kaynaklı 3 kΩ, 6 kΩ, 2 kΩ devresi");
      }

      case "h10-u11": {
        var s =
          // Sol 1 A kaynağı
          wire(72, 42, 72, 92) +
          wire(72, 138, 72, 198) +
          iSource(72, 115, 23, "1 A", 36, 0, "start") +
          // Üst kol: 1.5 kΩ + 0.7 kΩ
          res(72, 42, 175, 42, "var(--devre)", { label: "1.5 kΩ", ly: -19 }) +
          res(175, 42, 275, 42, "var(--devre)", { label: "0.7 kΩ", ly: -19 }) +
          // Orta dikey kol: 7 kΩ + 150 Ω
          res(275, 42, 275, 120, "var(--devre)", { label: "7 kΩ", lx: -22, ly: 0, anchor: "end" }) +
          res(275, 120, 275, 198, "var(--devre)", { label: "150 Ω", lx: -22, ly: 0, anchor: "end" }) +
          // Sağ kol: 150 Ω + 1 kΩ + 5 V
          res(275, 42, 395, 42, "var(--devre)", { label: "150 Ω", ly: -19 }) +
          res(395, 42, 395, 128, "var(--devre)", { label: "1 kΩ", lx: -22, ly: 0, anchor: "end" }) +
          wire(395, 128, 395, 140) +
          wire(395, 184, 395, 198) +
          vSource(395, 162, 22, "5 V", -40, 0) +
          // Alt hat
          wire(72, 198, 395, 198) +
          dot(275, 42, "var(--ag)") +
          dot(275, 198, "var(--ag)");
        return svgWrap(450, 222, s, "Çok elemanlı karma devre");
      }

      case "h10-u12": {
        var s =
          wire(76, 44, 76, 86) +
          wire(76, 134, 76, 176) +
          vSource(76, 110, 24, "", 0, 0) +
          // Üst sol 1 kΩ ve alt sol 1 kΩ
          res(76, 44, 225, 44, "var(--devre)", { label: "1 kΩ", ly: -19 }) +
          res(76, 176, 225, 176, "var(--devre)", { label: "1 kΩ", ly: 20 }) +
          // Orta dikey 1 kΩ
          res(225, 44, 225, 176, "var(--devre)", { label: "1 kΩ", lx: -24, ly: 0, anchor: "end" }) +
          // Sağ halka: üst 1 kΩ, sağ 1 kΩ, alt 1 kΩ
          res(225, 44, 375, 44, "var(--devre)", { label: "1 kΩ", ly: -19 }) +
          res(375, 44, 375, 176, "var(--devre)", { label: "1 kΩ", lx: -24, ly: 0, anchor: "end" }) +
          res(225, 176, 375, 176, "var(--devre)", { label: "1 kΩ", ly: 20 }) +
          dot(225, 44, "var(--ag)") +
          dot(225, 176, "var(--ag)");
        return svgWrap(425, 215, s, "Altı adet 1 kΩ dirençli karma devre");
      }

      case "h10-u13": {
        var s =
          wire(48, 116, 88, 116) +
          wire(88, 72, 88, 160) +
          // Üst kol: (6 Ω || 12 Ω) seri 4 Ω
          wire(88, 72, 128, 72) +
          wire(128, 42, 128, 102) +
          res(128, 42, 232, 42, "var(--primary)", { label: "6 Ω", ly: -18 }) +
          res(128, 102, 232, 102, "var(--primary)", { label: "12 Ω", ly: -18 }) +
          wire(232, 42, 232, 102) +
          wire(232, 72, 255, 72) +
          res(255, 72, 345, 72, "var(--danger)", { label: "4 Ω", ly: -18 }) +
          wire(345, 72, 372, 72) +
          // Alt kol: 2 Ω + 6 Ω
          wire(88, 160, 120, 160) +
          res(120, 160, 225, 160, "var(--danger)", { label: "2 Ω", ly: 19 }) +
          wire(225, 160, 240, 160) +
          res(240, 160, 345, 160, "var(--danger)", { label: "6 Ω", ly: 19 }) +
          wire(345, 160, 372, 160) +
          wire(372, 72, 372, 160) +
          wire(372, 116, 412, 116) +
          term(48, 116, "K", -18, 0, "end") +
          term(412, 116, "L", 18, 0, "start");
        return svgWrap(460, 200, s, "K-L arası karma direnç devresi");
      }

      case "h10-boss": {
        // A-B arası 10 dirençli ağ (Slayt 20 / Bölüm Sonu Canavarı)
        // Düğümler:
        // A=(58,52), B=(58,186)
        // N1=(165,52), N2=(295,52)
        // B1=(165,186), B2=(295,186), B3=(425,186)
        // N3=(425,52)
        var s =
          // A-B ve R_EQ oku
          '<line x1="58" y1="68" x2="58" y2="170" stroke="var(--ag)" stroke-width="1.6"/>' +
          '<polygon points="58,64 53,73 63,73" fill="var(--ag)"/>' +
          '<polygon points="58,174 53,165 63,165" fill="var(--ag)"/>' +
          '<text x="48" y="119" text-anchor="end" dominant-baseline="central" font-size="13" font-weight="800" fill="var(--ag)">R_EQ</text>' +
          // Ana hatlar ve dirençler
          res(58, 52, 165, 52, "var(--text)", { label: "R₁ = 6Ω", ly: -19, fs: 12 }) +
          res(165, 52, 165, 186, "var(--text)", { label: "R₂ = 8Ω", lx: -34, ly: 0, anchor: "end", fs: 12 }) +
          res(165, 52, 295, 52, "var(--text)", { label: "R₃ = 4Ω", ly: -19, fs: 12 }) +
          res(165, 186, 295, 52, "var(--devre)", { label: "R₄ = 8Ω", lx: -18, ly: -16, anchor: "end", fs: 12 }) +
          res(165, 186, 295, 186, "var(--text)", { label: "R₅ = 4Ω", ly: 20, fs: 12 }) +
          res(295, 52, 295, 186, "var(--text)", { label: "R₆ = 6Ω", lx: 12, ly: 18, anchor: "start", fs: 12 }) +
          res(295, 186, 425, 186, "var(--text)", { label: "R₇ = 8Ω", ly: 20, fs: 12 }) +
          res(295, 52, 425, 52, "var(--text)", { label: "R₈ = 10Ω", ly: -19, fs: 12 }) +
          res(295, 52, 425, 186, "var(--devre)", { label: "R₉ = 6Ω", lx: 22, ly: -14, anchor: "start", fs: 12 }) +
          wire(425, 52, 425, 82) +
          res(425, 82, 425, 156, "var(--text)", { label: "R₁₀ = 2Ω", lx: 16, ly: 0, anchor: "start", fs: 12 }) +
          wire(425, 156, 425, 186) +
          wire(58, 186, 165, 186) +
          dot(165, 52) + dot(295, 52) + dot(165, 186) + dot(295, 186) + dot(425, 186) +
          term(58, 52, "A", -18, 0, "end") +
          term(58, 186, "B", -18, 0, "end");
        return svgWrap(515, 224, s, "10 dirençli Bölüm Sonu Canavarı devresi");
      }

      case "h11-u4": {
        // Nötr [ ? ] kutulu diyagram (cevabı belli etmez!)
        var s =
          '<rect x="14" y="24" width="172" height="44" rx="10" fill="var(--bg-elev)" stroke="var(--ag)" stroke-width="2"/>' +
          '<text x="100" y="40" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">A: Silme Yetkisi</text>' +
          '<text x="100" y="56" text-anchor="middle" font-size="11" fill="var(--text-muted)">Var mı?</text>' +

          '<rect x="14" y="92" width="172" height="44" rx="10" fill="var(--bg-elev)" stroke="var(--ag)" stroke-width="2"/>' +
          '<text x="100" y="108" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">B: Dosya Mevcut</text>' +
          '<text x="100" y="124" text-anchor="middle" font-size="11" fill="var(--text-muted)">mu?</text>' +

          '<path d="M186,46 L218,46 L218,64 L242,64" fill="none" stroke="var(--ag)" stroke-width="2.3"/>' +
          '<path d="M186,114 L218,114 L218,96 L242,96" fill="none" stroke="var(--ag)" stroke-width="2.3"/>' +

          '<rect x="242" y="44" width="84" height="72" rx="12" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2.6" stroke-dasharray="6 4"/>' +
          '<text x="284" y="80" text-anchor="middle" dominant-baseline="central" font-size="30" font-weight="900" fill="var(--primary)">?</text>' +

          '<line x1="326" y1="80" x2="372" y2="80" stroke="var(--text)" stroke-width="2.4"/>' +
          '<polygon points="376,80 366,74 366,86" fill="var(--text)"/>' +
          '<text x="348" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">Y</text>' +

          '<rect x="378" y="50" width="128" height="60" rx="10" fill="var(--success-soft)" stroke="var(--success)" stroke-width="2"/>' +
          '<text x="442" y="74" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">Dosya Silinir</text>' +
          '<text x="442" y="92" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--success)">(Y = 1)</text>';
        return svgWrap(520, 156, s, "Dosya silme senaryosu lojik kapı bloğu (gizli)");
      }

      case "h11-u8": {
        // Nötr [ ? ] kutulu diyagram (cevabı belli etmez!)
        var s =
          '<rect x="14" y="24" width="176" height="44" rx="10" fill="var(--bg-elev)" stroke="var(--ag)" stroke-width="2"/>' +
          '<text x="102" y="40" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--text)">A: "Parolamı Unuttum"</text>' +
          '<text x="102" y="56" text-anchor="middle" font-size="11" fill="var(--text-muted)">tıklandı mı?</text>' +

          '<rect x="14" y="92" width="176" height="44" rx="10" fill="var(--bg-elev)" stroke="var(--ag)" stroke-width="2"/>' +
          '<text x="102" y="108" text-anchor="middle" font-size="11.2" font-weight="800" fill="var(--text)">B: Destek Ekibinden</text>' +
          '<text x="102" y="124" text-anchor="middle" font-size="11" fill="var(--text-muted)">talep geldi mi?</text>' +

          '<path d="M190,46 L218,46 L218,64 L242,64" fill="none" stroke="var(--ag)" stroke-width="2.3"/>' +
          '<path d="M190,114 L218,114 L218,96 L242,96" fill="none" stroke="var(--ag)" stroke-width="2.3"/>' +

          '<rect x="242" y="44" width="84" height="72" rx="12" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2.6" stroke-dasharray="6 4"/>' +
          '<text x="284" y="80" text-anchor="middle" dominant-baseline="central" font-size="30" font-weight="900" fill="var(--primary)">?</text>' +

          '<line x1="326" y1="80" x2="372" y2="80" stroke="var(--text)" stroke-width="2.4"/>' +
          '<polygon points="376,80 366,74 366,86" fill="var(--text)"/>' +
          '<text x="348" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="var(--text)">Y</text>' +

          '<rect x="378" y="48" width="132" height="64" rx="10" fill="var(--success-soft)" stroke="var(--success)" stroke-width="2"/>' +
          '<text x="444" y="69" text-anchor="middle" font-size="11.5" font-weight="800" fill="var(--text)">Parola Sıfırlama</text>' +
          '<text x="444" y="84" text-anchor="middle" font-size="11" fill="var(--text)">Bağlantısı Gönderilir</text>' +
          '<text x="444" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="var(--success)">(Y = 1)</text>';
        return svgWrap(524, 156, s, "Parola sıfırlama senaryosu lojik kapı bloğu (gizli)");
      }

      default:
        return "";
    }
  }

  window.DEVRE_UYGULAMALAR = {
    weeks: [
      { id: "h9", label: "9. Hafta · Paralel Devreler", short: "Hafta 9", count: 16 },
      { id: "h10", label: "10. Hafta · Seri & Paralel", short: "Hafta 10", count: 14 },
      { id: "h11", label: "11. Hafta · Lojik Kapılar (AND/OR)", short: "Hafta 11", count: 8 },
      { id: "h12", label: "12. Hafta · NOT & Modelleme", short: "Hafta 12", count: 7 },
      { id: "h13", label: "13. Hafta · Birleşik Devreler", short: "Hafta 13", count: 17 }
    ],
    renderSvg: renderSvg,
    items: [
      // ===================== 9. HAFTA (16 soru) =====================
      {
        id: "uyg-h9-0",
        week: "h9",
        label: "Uygulama (Devre)",
        title: "İki Dirençli Paralel Devre",
        prompt: "Şekildeki 12 V gerilim kaynağına paralel bağlı R₁ = 3 Ω ve R₂ = 4 Ω dirençlerinden oluşan devreyi inceleyiniz.",
        svgKey: "h9-parallel-12v",
        tasks: [
          "Her bir dirençten geçen kol akımlarını (I₁ ve I₂) hesaplayınız.",
          "Devrenin eşdeğer direncini (R_eş) ve toplam akımını (I_T) bulunuz."
        ]
      },
      {
        id: "uyg-h9-1",
        week: "h9",
        label: "Uygulama 1",
        title: "Temel Bilgi (Gerilim)",
        prompt: "Paralel bağlı bir elektrik devresinde bulunan dirençlerin uçları arasındaki gerilim nasıl davranır?",
        tasks: [
          "Paralel kollardaki gerilim ilişkisini formül ve gerekçesiyle açıklayınız."
        ]
      },
      {
        id: "uyg-h9-2",
        week: "h9",
        label: "Uygulama 2",
        title: "Temel Bilgi (Devre Özellikleri)",
        prompt: "Paralel bağlı dirençlerden oluşan bir devrede gerilim, kol akımları, toplam akım ve eşdeğer direnç ilişkilerini inceleyiniz.",
        tasks: [
          "Her koldaki gerilim ve akım dağılımını açıklayınız.",
          "Eşdeğer direncin en küçük dirence göre durumunu ve direnç sayısı arttıkça nasıl değiştiğini belirtiniz."
        ]
      },
      {
        id: "uyg-h9-3",
        week: "h9",
        label: "Uygulama 3",
        title: "Eşdeğer Direnç",
        prompt: "20 Ω ve 30 Ω değerindeki iki direnç birbirine paralel bağlanmıştır.",
        tasks: [
          "Devrenin eşdeğer direncini (Ω cinsinden) hesaplayınız."
        ]
      },
      {
        id: "uyg-h9-4",
        week: "h9",
        label: "Uygulama 4",
        title: "Eşdeğer Direnç",
        prompt: "15 Ω ve 10 Ω değerindeki iki direnç birbirine paralel bağlanmıştır.",
        tasks: [
          "Devrenin eşdeğer direncini (Ω cinsinden) hesaplayınız."
        ]
      },
      {
        id: "uyg-h9-5",
        week: "h9",
        label: "Uygulama 5",
        title: "Kol Akımı",
        prompt: "12 V gerilim kaynağına paralel bağlanan 4 Ω değerindeki bir direnç bulunmaktadır.",
        tasks: [
          "Bu dirençten geçen akımı (amper cinsinden) hesaplayınız."
        ]
      },
      {
        id: "uyg-h9-6",
        week: "h9",
        label: "Uygulama 6",
        title: "Kol Akımı",
        prompt: "18 V gerilim kaynağına paralel bağlanan 6 Ω değerindeki bir direnç bulunmaktadır.",
        tasks: [
          "Bu dirençten geçen akımı (amper cinsinden) hesaplayınız."
        ]
      },
      {
        id: "uyg-h9-7",
        week: "h9",
        label: "Uygulama 7",
        title: "Toplam Akım",
        prompt: "Bir paralel devrede üç direnç bulunmaktadır. Dirençlerden geçen akımlar sırasıyla 2 A, 3 A ve 5 A'dir.",
        tasks: [
          "Devrenin toplam akımını (amper cinsinden) hesaplayınız."
        ]
      },
      {
        id: "uyg-h9-8",
        week: "h9",
        label: "Uygulama 8 (Sunu: Uygulama-5)",
        title: "Üç Dirençli Paralel Devre",
        prompt: "24 V gerilim kaynağına 6 Ω, 8 Ω ve 12 Ω değerinde üç direnç paralel bağlanmıştır.",
        tasks: [
          "Her bir koldan geçen akımı ve devrenin toplam akımını (amper cinsinden) hesaplayınız."
        ]
      },
      {
        id: "uyg-h9-9",
        week: "h9",
        label: "Uygulama 9 (Sunu: Uygulama-6)",
        title: "Dört Dirençli Paralel Devre",
        prompt: "Paralel bağlı dört dirençten geçen akımlar sırasıyla 1,5 A, 2 A, 2,5 A ve 3 A'dir.",
        tasks: [
          "Devrenin toplam akımını (amper cinsinden) hesaplayınız."
        ]
      },
      {
        id: "uyg-h9-10",
        week: "h9",
        label: "Uygulama 10 (Sunu: Uygulama-7)",
        title: "Devre Yorumu (Ampul Arızası)",
        prompt: "Paralel bağlı üç ampulden biri bozulduğunda diğer ampuller çalışmaya devam etmektedir.",
        tasks: [
          "Bu durumun temel elektriksel nedenini açıklayınız."
        ]
      },
      {
        id: "uyg-h9-11",
        week: "h9",
        label: "Uygulama 11 (Sunu: Uygulama-8)",
        title: "Devre Yorumu (Anahtar Açılması)",
        prompt: "Paralel bağlı bir elektrik devresinde kollardan birindeki anahtar açılmaktadır.",
        tasks: [
          "Anahtarı açılan kolda ve diğer kollarda ne gerçekleştiğini açıklayınız.",
          "Devrenin toplam akımı ve eşdeğer direncinin nasıl etkilendiğini yorumlayınız."
        ]
      },
      {
        id: "uyg-h9-12",
        week: "h9",
        label: "Uygulama 12 (Sunu: Uygulama-9)",
        title: "Üç Dirençli Devrede R_eş ve I_T",
        prompt: "48 V gerilim kaynağına paralel bağlanan üç dirençten birincisi 8 Ω, ikincisi 12 Ω ve üçüncüsü 24 Ω değerindedir.",
        tasks: [
          "Devrenin eşdeğer direncini (R_T) hesaplayınız.",
          "Devrenin toplam akımını (I_T) hesaplayınız."
        ]
      },
      {
        id: "uyg-h9-13",
        week: "h9",
        label: "Uygulama 13 (Sunu: Uygulama-10)",
        title: "Üç Dirençli Devrede R_eş ve I_T",
        prompt: "72 V gerilim kaynağına paralel bağlanan üç direncin değerleri sırasıyla 12 Ω, 18 Ω ve 36 Ω'dur.",
        tasks: [
          "Devrenin eşdeğer direncini (R_T) hesaplayınız.",
          "Devrenin toplam akımını (I_T) hesaplayınız."
        ]
      },
      {
        id: "uyg-h9-14",
        week: "h9",
        label: "Uygulama 14 (Sunu: Uygulama-11)",
        title: "Devrede Değişiklik",
        prompt: "12 V gerilim kaynağına paralel bağlı iki adet 6 Ω direnç bulunmaktadır. Devreye üçüncü bir 6 Ω direnç paralel olarak eklenmektedir.",
        tasks: [
          "Yeni direnç eklendiğinde eşdeğer direncin ve toplam akımın nasıl değiştiğini hesaplayarak açıklayınız."
        ]
      },
      {
        id: "uyg-h9-15",
        week: "h9",
        label: "Uygulama 15 (Sunu: Uygulama-12)",
        title: "Devrede Değişiklik",
        prompt: "Birbirine paralel bağlı iki adet 12 Ω direnç bulunan bir devreye, üçüncü bir 12 Ω direnç yine paralel olarak eklenmektedir.",
        tasks: [
          "Devrenin eşdeğer direncinin ilk ve son durumdaki değerlerini hesaplayarak değişimi belirtiniz."
        ]
      },

      // ===================== 10. HAFTA (14 soru) =====================
      {
        id: "uyg-h10-1",
        week: "h10",
        label: "Uygulama 1",
        title: "Paralel Direnç Grupları",
        prompt: "Aşağıdaki iki paralel direnç devresini inceleyiniz.",
        svgKey: "h10-u1",
        tasks: [
          "Her iki devredeki eşdeğer direnci ayrı ayrı bulunuz."
        ]
      },
      {
        id: "uyg-h10-2",
        week: "h10",
        label: "Uygulama 2",
        title: "9 V Kaynaklı Paralel Devre",
        prompt: "Şekildeki 9 V kaynaklı paralel devreyi inceleyiniz.",
        svgKey: "h10-u2",
        tasks: [
          "Devredeki eşdeğer direnci bulunuz."
        ]
      },
      {
        id: "uyg-h10-3",
        week: "h10",
        label: "Uygulama 3",
        title: "+5 V / -5 V Paralel Devre",
        prompt: "Şekildeki +5 V ve −5 V uçları arasına bağlı paralel direnç devresini inceleyiniz.",
        svgKey: "h10-u3",
        tasks: [
          "Devredeki eşdeğer direnci bulunuz."
        ]
      },
      {
        id: "uyg-h10-4",
        week: "h10",
        label: "Uygulama 4",
        title: "1 A Girişli Paralel Devre",
        prompt: "Şekildeki paralel direnç devresini inceleyiniz.",
        svgKey: "h10-u4",
        tasks: [
          "Devredeki eşdeğer direnci bulunuz."
        ]
      },
      {
        id: "uyg-h10-5",
        week: "h10",
        label: "Uygulama 5",
        title: "Seri Devrede Voltmetre ve Bilinmeyen Direnç",
        prompt: "Şekildeki elektrik devresinde R₂ direnci uçları arasına bağlı olan voltmetre 8 voltu gösteriyor.",
        svgKey: "h10-u5",
        tasks: [
          "Buna göre R₁ direncinin kaç Ω olduğunu hesaplayınız."
        ]
      },
      {
        id: "uyg-h10-6",
        week: "h10",
        label: "Uygulama 6",
        title: "Paralel Devre Analizi (18 V)",
        prompt: "Şekildeki elektrik devresi için aşağıdaki yargıları inceleyiniz:\nI. Eşdeğer direnç 2 Ω'dur.\nII. Ana kol akımı 9 A'dir.\nIII. R₁ direncinden geçen akım 6 A'dir.",
        svgKey: "h10-u6",
        tasks: [
          "Yargılardan hangilerinin doğru olduğunu işlemlerinizle göstererek belirleyiniz."
        ]
      },
      {
        id: "uyg-h10-7",
        week: "h10",
        label: "Uygulama 7",
        title: "K–L Karma Devre Parçası",
        prompt: "Şekildeki K – L elektrik devre parçasını inceleyiniz.",
        svgKey: "h10-u7",
        tasks: [
          "K – L noktaları arasındaki eşdeğer direnci (Ω cinsinden) hesaplayınız."
        ]
      },
      {
        id: "uyg-h10-8",
        week: "h10",
        label: "Uygulama 8",
        title: "Sembolik Seri, Paralel ve Karma Devreler",
        prompt: "Aşağıdaki üç devrede dirençler sembolik olarak (R1, R2, R3, R4) verilmiştir.",
        svgKey: "h10-u8",
        tasks: [
          "Verilen üç devre için eşdeğer direnç (R_eş) ifadelerini ayrı ayrı yazınız."
        ]
      },
      {
        id: "uyg-h10-9",
        week: "h10",
        label: "Uygulama 9",
        title: "Karma Devre (5 V)",
        prompt: "Şekildeki 5 V kaynaklı karma devreyi inceleyiniz.",
        svgKey: "h10-u9",
        tasks: [
          "Devredeki eşdeğer direnci bulunuz."
        ]
      },
      {
        id: "uyg-h10-10",
        week: "h10",
        label: "Uygulama 10",
        title: "Akım Kaynaklı Devre Topolojisi",
        prompt: "Şekildeki akım kaynaklı devre bağlantısını inceleyiniz.",
        svgKey: "h10-u10",
        tasks: [
          "Düğümleri takip ederek devredeki eşdeğer direnci bulunuz."
        ]
      },
      {
        id: "uyg-h10-11",
        week: "h10",
        label: "Uygulama 11",
        title: "Çok Elemanlı Karma Devre",
        prompt: "Şekildeki çok elemanlı devreyi inceleyiniz.",
        svgKey: "h10-u11",
        tasks: [
          "Devredeki dirençlerin bağlantı yapısını analiz ederek eşdeğer direnci bulunuz."
        ]
      },
      {
        id: "uyg-h10-12",
        week: "h10",
        label: "Uygulama 12",
        title: "Altı Adet 1 kΩ Dirençli Karma Devre",
        prompt: "Şekildeki altı adet 1 kΩ dirençten oluşan devreyi inceleyiniz.",
        svgKey: "h10-u12",
        tasks: [
          "Devredeki eşdeğer direnci adım adım indirgeyerek bulunuz."
        ]
      },
      {
        id: "uyg-h10-13",
        week: "h10",
        label: "Uygulama 13",
        title: "K–L Karma Devresi",
        prompt: "Şekildeki devrede K ve L noktaları arasındaki bağlantıyı inceleyiniz.",
        svgKey: "h10-u13",
        tasks: [
          "K ve L noktaları arasındaki eşdeğer direnci (Ω cinsinden) hesaplayınız."
        ]
      },
      {
        id: "uyg-h10-boss",
        week: "h10",
        label: "Bölüm Sonu Canavarı",
        title: "10 Dirençli A–B Köprü/Merdiven Ağı",
        boss: true,
        prompt: "A ve B uçları arasında R₁ = 6 Ω'dan R₁₀ = 2 Ω'a kadar 10 dirençten oluşan karma devreyi inceleyiniz.",
        svgKey: "h10-boss",
        tasks: [
          "A ve B uçları arasındaki eşdeğer direnci (R_EQ) adım adım indirgeyerek hesaplayınız."
        ]
      },

      // ===================== 11. HAFTA (8 soru) =====================
      {
        id: "uyg-h11-1",
        week: "h11",
        label: "Uygulama 1",
        title: "AND (VE) Kapısı Koşulu",
        prompt: "AND (VE) kapısında çıkışın 1 olabilmesi için girişlerin tamamının .......... olması gerekir.",
        tasks: [
          "Boşluğu doğru ifade ile doldurunuz ve nedenini kısaca açıklayınız."
        ]
      },
      {
        id: "uyg-h11-2",
        week: "h11",
        label: "Uygulama 2",
        title: "AND Kapısı Boolean Gösterimi",
        prompt: "İki girişli (A ve B) bir AND kapısının Boolean matematiksel gösterimini belirleyiniz.",
        tasks: [
          "Boolean ifadesini yazınız ve sembolünü çiziniz."
        ]
      },
      {
        id: "uyg-h11-3",
        week: "h11",
        label: "Uygulama 3",
        title: "AND Doğruluk Tablosu Tamamlama",
        prompt: "Aşağıdaki iki girişli AND (Y = A · B) doğruluk tablosunda boş bırakılan hücreleri doldurunuz.",
        truthTable: {
          headers: ["A", "B", "Y = A · B"],
          rows: [
            ["0", "", "0"],
            ["", "1", "0"],
            ["1", "0", ""],
            ["1", "1", ""]
          ]
        },
        tasks: [
          "Tablodaki dört boş hücrenin değerlerini belirleyiniz."
        ]
      },
      {
        id: "uyg-h11-4",
        week: "h11",
        label: "Uygulama 4",
        title: "Güvenli Dosya Silme Senaryosu",
        prompt: "Bir bilgisayar programcısı, kullanıcıların bilgisayarlarındaki dosyaları güvenli bir şekilde silebilmelerini sağlayan bir program geliştirmektedir. Programda bir dosyanın silinebilmesi için:\n• **A:** Kullanıcının dosya silme yetkisinin bulunması,\n• **B:** Silinmek istenen dosyanın mevcut olması,\nkoşullarının **aynı anda** sağlanması gerekmektedir.",
        svgKey: "h11-u4",
        tasks: [
          "A ve B koşullarını sağlayan uygun lojik kapıyı belirleyiniz.",
          "Seçtiğiniz kapının sembolünü çizip doğruluk tablosunu oluşturunuz."
        ]
      },
      {
        id: "uyg-h11-5",
        week: "h11",
        label: "Uygulama 5",
        title: "OR (VEYA) Kapısı İfadeleri",
        prompt: "OR (VEYA) kapısının çalışma prensibine göre aşağıdaki ifadeleri inceleyiniz:\nI. A = 0 ve B = 0 olduğunda Y = 0 olur.\nII. A = 0 ve B = 1 olduğunda Y = 1 olur.\nIII. A = 1 ve B = 0 olduğunda Y = 0 olur.\nIV. A = 1 ve B = 1 olduğunda Y = 1 olur.",
        tasks: [
          "Bu ifadelerden hangilerinin doğru, hangilerinin yanlış olduğunu gerekçesiyle belirleyiniz."
        ]
      },
      {
        id: "uyg-h11-6",
        week: "h11",
        label: "Uygulama 6",
        title: "OR Kapısı Boolean Gösterimi",
        prompt: "İki girişli (A ve B) bir OR kapısının Boolean matematiksel gösterimini belirleyiniz.",
        tasks: [
          "Boolean ifadesini yazınız ve sembolünü çiziniz."
        ]
      },
      {
        id: "uyg-h11-7",
        week: "h11",
        label: "Uygulama 7",
        title: "Önermeli OR (∨) Doğruluk Tablosu",
        prompt: "Aşağıda iki önerme ve bu önermelerin **veya (∨)** işlemi (önermeli OR kapısı) için hazırlanmış doğruluk tablosu verilmiştir:\n• **p:** \"Kullanıcı sisteme giriş yaptı.\"\n• **q:** \"Kullanıcının kayıtlı e-posta adresi var.\"\n• **p ∨ q:** \"Kullanıcı sisteme giriş yaptı **veya** kayıtlı e-posta adresi var.\"",
        truthTable: {
          headers: ["p", "q", "p ∨ q"],
          rows: [
            ["0", "", "0"],
            ["", "1", "1"],
            ["1", "0", ""],
            ["1", "1", ""]
          ]
        },
        tasks: [
          "Tablodaki boş bırakılan dört hücreyi doğru şekilde tamamlayınız."
        ]
      },
      {
        id: "uyg-h11-8",
        week: "h11",
        label: "Uygulama 8",
        title: "Parola Sıfırlama Senaryosu",
        prompt: "Bir bilgisayar programcısı, uygulamasında kullanıcıya parola sıfırlama bağlantısı göndermek istemektedir. Bağlantı, aşağıdaki iki koşuldan **en az biri** sağlandığında gönderilmelidir:\n• **A:** Kullanıcı, \"Parolamı Unuttum\" bağlantısına tıklamış olmalı,\n• **B:** Kullanıcı, destek ekibinden parola sıfırlama talebi göndermiş olmalı.",
        svgKey: "h11-u8",
        tasks: [
          "Bu senaryoda kullanılacak uygun lojik kapıyı belirleyiniz.",
          "Seçtiğiniz kapının sembolünü çizip doğruluk tablosunu oluşturunuz."
        ]
      },

      // ===================== 12. HAFTA (7 soru) =====================
      {
        id: "uyg-h12-1",
        week: "h12",
        label: "Uygulama 1",
        title: "Temel Lojik İfade Çizimi (OR)",
        prompt: "Aşağıda verilen mantıksal ifadeyi inceleyiniz.",
        formulaHtml: "Y = A + B",
        tasks: [
          "Verilen mantıksal ifadeye uygun lojik devre şemasını çiziniz.",
          "Doğruluk tablosunu oluşturunuz."
        ]
      },
      {
        id: "uyg-h12-2",
        week: "h12",
        label: "Uygulama 2",
        title: "Temel Lojik İfade Çizimi (AND)",
        prompt: "Aşağıda verilen mantıksal ifadeyi inceleyiniz.",
        formulaHtml: "Y = A · C",
        tasks: [
          "Verilen mantıksal ifadeye uygun lojik devre şemasını çiziniz.",
          "Doğruluk tablosunu oluşturunuz."
        ]
      },
      {
        id: "uyg-h12-3",
        week: "h12",
        label: "Uygulama 3",
        title: "Güvenlik Kontrollü Otomatik Kapı Sistemi",
        prompt: "Bir kapının açılması için aşağıdaki koşullar sağlanmalıdır: Kapı, yetkili kart okutulduğunda **veya** güvenlik görevlisi açma butonuna bastığında açılabilir. Ancak acil güvenlik kilidi devredeyse kapı hiçbir şekilde açılmamalıdır.",
        varTable: [
          ["A", "Yetkili kartın okutulması", "1 (Okutulursa)", "0 (Okutulmazsa)"],
          ["B", "Güvenlik görevlisi açma butonuna basımı", "1 (Basarsa)", "0 (Basmazsa)"],
          ["C", "Güvenlik kilidi aktifliği", "1 (Aktifse)", "0 (Aktif değilse)"]
        ],
        tasks: [
          "Mantıksal ifadeyi oluşturunuz.",
          "Kullanılacak mantık kapılarını belirleyip devre şemasını çiziniz.",
          "Doğruluk tablosunu oluşturunuz."
        ]
      },
      {
        id: "uyg-h12-4",
        week: "h12",
        label: "Uygulama 4",
        title: "Akıllı Sulama Sistemi",
        prompt: "Bir serada otomatik sulama sistemi kurulmak istenmektedir. Sistemin, toprağın kuru olması ve su deposunda yeterli su bulunması durumunda çalışması; ancak yağmur sensörünün yağmur algılaması durumunda sulamanın devre dışı kalması istenmektedir.",
        varTable: [
          ["A", "Toprağın kuruluğu (sunudaki tanım)", "1 (Islak)", "0 (Kuru)"],
          ["B", "Depoda yeterli su durumu", "1 (Su var)", "0 (Su yok)"],
          ["C", "Yağmur sensörü", "1 (Yağmur var)", "0 (Yağmur yok)"]
        ],
        tasks: [
          "Sistemin mantıksal ifadesini oluşturunuz.",
          "Devre şemasını çiziniz ve doğruluk tablosunu oluşturunuz."
        ]
      },
      {
        id: "uyg-h12-5",
        week: "h12",
        label: "Uygulama 5",
        title: "Hastane Acil Durum Uyarı Sistemi",
        prompt: "Bir hastanede acil durum uyarı sistemi tasarlanacaktır. Yangın sensörünün veya gaz sensörünün tehlike algılaması durumunda alarmın çalışması istenmektedir. Ancak sistem bakım modundayken alarmın devre dışı kalması gerekmektedir.",
        varTable: [
          ["A", "Yangın sensörü", "1 (Yangın var)", "0 (Yangın yok)"],
          ["B", "Gaz sensörü", "1 (Gaz algılandı)", "0 (Gaz yok)"],
          ["C", "Bakım modu", "1 (Aktif)", "0 (Pasif)"],
          ["Y", "Alarm", "1 (Çalar)", "0 (Çalmaz)"]
        ],
        tasks: [
          "Mantıksal ifadeyi oluşturunuz.",
          "Kullanılacak mantık kapılarını belirleyiniz.",
          "Devre şemasını çiziniz.",
          "Doğruluk tablosunu oluşturunuz."
        ]
      },
      {
        id: "uyg-h12-6",
        week: "h12",
        label: "Uygulama 6",
        title: "Pist Güvenlik Sistemi",
        prompt: "Bir havalimanında uçakların piste güvenli iniş yapabilmesini kontrol eden otomatik bir sistem tasarlanacaktır.\nSistemin iniş izni vermesi için aşağıdaki koşulların sağlanması gerekmektedir:\n• Pistte yabancı cisim algılanmamalıdır.\n• Hava koşulları iniş için uygun olmalıdır.\n• Pist bakımda olmamalıdır.",
        varTable: [
          ["A", "Pistte yabancı cisim algılandı", "1 (Var)", "0 (Yok)"],
          ["B", "Hava koşulları uygun", "1 (Uygun)", "0 (Uygun değil)"],
          ["C", "Pist bakımda", "1 (Bakımda)", "0 (Bakımda değil)"]
        ],
        tasks: [
          "Mantıksal ifadeyi oluşturunuz.",
          "Kullanılacak mantık kapılarını belirleyiniz.",
          "Devre şemasını çiziniz.",
          "Doğruluk tablosunu oluşturunuz."
        ]
      },
      {
        id: "uyg-h12-7",
        week: "h12",
        label: "Uygulama 7 · Bölüm Sonu Canavarı",
        title: "Bir Yardım Kampında Acil Durum Malzeme Dağıtım Sistemi",
        boss: true,
        prompt: "Bir yardım kampında, ihtiyaç sahiplerine temel yaşam malzemelerinin dağıtımını kontrol eden otomatik bir sistem tasarlanmak istenmektedir. Sistem, belirli koşullar sağlandığında dağıtım ünitesini çalıştıracaktır.\nDağıtım sisteminin çalışması için aşağıdaki koşulların sağlanması gerekmektedir:\n• Kampta gıda stoğunun yeterli olması,\n• Kampta temiz su stoğunun yeterli olması,\n• İhtiyaç sahiplerinden **gıda veya su talebinin bulunması**,\n• Güvenlik nedeniyle dağıtımın durdurulmasını gerektiren bir durumun bulunmaması.",
        tasks: [
          "Sistemin çalışmasını sağlayan mantıksal ifadeyi oluşturunuz (giriş değişkenlerini tanımlayarak).",
          "AND, OR ve NOT mantık kapılarını kullanarak devre şemasını çiziniz.",
          "Sistemin doğruluk tablosunu oluşturunuz.",
          "Gıda ve su stoklarının yeterli, gıda veya su talebinin bulunduğu ve güvenlik engelinin olmadığı durumda sistemin çıkış değerini hesaplayınız.",
          "Sistemin hangi durumlarda çalışmayacağını açıklayınız."
        ]
      },

      // ===================== 13. HAFTA (17 soru) =====================
      {
        id: "uyg-h13-1",
        week: "h13",
        label: "Uygulama 1",
        title: "Birleşik Lojik İfade",
        formulaHtml: "Y = (A · B) + C",
        inputs: ["A = 1", "B = 0", "C = 1"],
        tasks: [
          "Verilen girişlere göre devrenin çıkış değerini (Y) hesaplayınız.",
          "Lojik devre şemasını çiziniz."
        ]
      },
      {
        id: "uyg-h13-2",
        week: "h13",
        label: "Uygulama 2",
        title: "Birleşik Lojik İfade",
        formulaHtml: "Y = (A + B) · C",
        inputs: ["A = 1", "B = 0", "C = 0"],
        tasks: [
          "Verilen girişlere göre devrenin çıkış değerini (Y) hesaplayınız.",
          "Lojik devre şemasını çiziniz."
        ]
      },
      {
        id: "uyg-h13-3",
        week: "h13",
        label: "Uygulama 3",
        title: "Terslenmiş VE (NAND Yapısı)",
        formulaHtml: 'Y = <span class="ov">A · B</span>',
        inputs: ["A = 1", "B = 1"],
        tasks: [
          "Verilen girişlere göre devrenin çıkış değerini (Y) hesaplayınız.",
          "Lojik devre şemasını çiziniz."
        ]
      },
      {
        id: "uyg-h13-4",
        week: "h13",
        label: "Uygulama 4",
        title: "Terslenmiş VEYA (NOR Yapısı)",
        formulaHtml: 'Y = <span class="ov">A + B</span>',
        inputs: ["A = 0", "B = 0"],
        tasks: [
          "Verilen girişlere göre devrenin çıkış değerini (Y) hesaplayınız.",
          "Lojik devre şemasını çiziniz."
        ]
      },
      {
        id: "uyg-h13-5",
        week: "h13",
        label: "Uygulama 5",
        title: "Birleşik Lojik İfade",
        formulaHtml: 'Y = <span class="ov">(A · B) + C</span>',
        inputs: ["A = 1", "B = 1", "C = 0"],
        tasks: [
          "Verilen girişlere göre devrenin çıkış değerini (Y) hesaplayınız.",
          "Lojik devre şemasını çiziniz."
        ]
      },
      {
        id: "uyg-h13-6",
        week: "h13",
        label: "Uygulama 6",
        title: "Birleşik Lojik İfade",
        formulaHtml: 'Y = <span class="ov">(A + B) · C</span>',
        inputs: ["A = 0", "B = 1", "C = 1"],
        tasks: [
          "Verilen girişlere göre devrenin çıkış değerini (Y) hesaplayınız.",
          "Lojik devre şemasını çiziniz."
        ]
      },
      {
        id: "uyg-h13-7",
        week: "h13",
        label: "Uygulama 7",
        title: "Birleşik Lojik İfade",
        formulaHtml: 'Y = (<span class="ov">A</span> · B) + C',
        inputs: ["A = 1", "B = 1", "C = 1"],
        tasks: [
          "Verilen girişlere göre devrenin çıkış değerini (Y) hesaplayınız.",
          "Lojik devre şemasını çiziniz."
        ]
      },
      {
        id: "uyg-h13-8",
        week: "h13",
        label: "Uygulama 8",
        title: "Dört Girişli Birleşik Devre",
        formulaHtml: "Y = (A · B) + (C · D)",
        inputs: ["A = 1", "B = 0", "C = 1", "D = 1"],
        tasks: [
          "Verilen girişlere göre devrenin çıkış değerini (Y) hesaplayınız.",
          "Lojik devre şemasını çiziniz."
        ]
      },
      {
        id: "uyg-h13-9",
        week: "h13",
        label: "Uygulama 9",
        title: "Birleşik Lojik İfade",
        formulaHtml: 'Y = (A + <span class="ov">B</span>) · C',
        inputs: ["A = 0", "B = 0", "C = 1"],
        tasks: [
          "Verilen girişlere göre devrenin çıkış değerini (Y) hesaplayınız.",
          "Lojik devre şemasını çiziniz."
        ]
      },
      {
        id: "uyg-h13-10",
        week: "h13",
        label: "Uygulama 10",
        title: "Dört Girişli Birleşik Devre",
        formulaHtml: "Y = (A · B) + (C · D)",
        inputs: ["A = 1", "B = 1", "C = 0", "D = 1"],
        tasks: [
          "Verilen girişlere göre devrenin çıkış değerini (Y) hesaplayınız.",
          "Lojik devre şemasını çiziniz."
        ]
      },
      {
        id: "uyg-h13-11",
        week: "h13",
        label: "Uygulama 11",
        title: "Dört Girişli Birleşik Devre",
        formulaHtml: 'Y = (A · <span class="ov">B</span>) + (C · D)',
        inputs: ["A = 1", "B = 0", "C = 1", "D = 0"],
        tasks: [
          "Verilen girişlere göre devrenin çıkış değerini (Y) hesaplayınız.",
          "Lojik devre şemasını çiziniz."
        ]
      },
      {
        id: "uyg-h13-12",
        week: "h13",
        label: "Uygulama 12",
        title: "Dört Girişli Birleşik Devre",
        formulaHtml: 'Y = <span class="ov">(A + B)</span> · (C + D)',
        inputs: ["A = 0", "B = 0", "C = 1", "D = 0"],
        tasks: [
          "Verilen girişlere göre devrenin çıkış değerini (Y) hesaplayınız.",
          "Lojik devre şemasını çiziniz."
        ]
      },
      {
        id: "uyg-h13-13",
        week: "h13",
        label: "Uygulama 13",
        title: "Dört Girişli Birleşik Devre",
        formulaHtml: 'Y = (<span class="ov">A</span> · B) + (<span class="ov">C</span> · D)',
        inputs: ["A = 1", "B = 1", "C = 0", "D = 1"],
        tasks: [
          "Verilen girişlere göre devrenin çıkış değerini (Y) hesaplayınız.",
          "Lojik devre şemasını çiziniz."
        ]
      },
      {
        id: "uyg-h13-14",
        week: "h13",
        label: "Uygulama 14",
        title: "Dört Girişli Birleşik Devre",
        formulaHtml: 'Y = <span class="ov">(A + B)</span> · (C + <span class="ov">D</span>)',
        inputs: ["A = 0", "B = 0", "C = 1", "D = 1"],
        tasks: [
          "Verilen girişlere göre devrenin çıkış değerini (Y) hesaplayınız.",
          "Lojik devre şemasını çiziniz."
        ]
      },
      {
        id: "uyg-h13-15",
        week: "h13",
        label: "Uygulama 15",
        title: "Beş Girişli Birleşik Devre",
        formulaHtml: 'Y = [(A · B) + <span class="ov">C</span>] · (D + E)',
        inputs: ["A = 1", "B = 1", "C = 0", "D = 0", "E = 1"],
        tasks: [
          "Verilen girişlere göre devrenin çıkış değerini (Y) hesaplayınız.",
          "Lojik devre şemasını çiziniz."
        ]
      },
      {
        id: "uyg-h13-16",
        week: "h13",
        label: "Uygulama 16",
        title: "Altı Girişli Birleşik Devre",
        formulaHtml: 'Y = [(A + B) · <span class="ov">C</span>] + [(D · E) + <span class="ov">F</span>]',
        inputs: ["A = 0", "B = 1", "C = 0", "D = 1", "E = 0", "F = 1"],
        tasks: [
          "Verilen girişlere göre devrenin çıkış değerini (Y) hesaplayınız.",
          "Lojik devre şemasını çiziniz."
        ]
      },
      {
        id: "uyg-h13-17",
        week: "h13",
        label: "Uygulama 17 · Bölüm Sonu Canavarı",
        title: "Sekiz Girişli Karmaşık Lojik Devre",
        boss: true,
        formulaHtml: 'Y = <span class="ov ov-outer">[(A · B) + <span class="ov">(C + D)</span>]</span> · [(E + <span class="ov">F</span>) · (G + <span class="ov">H</span>)]',
        inputs: ["A = 1", "B = 1", "C = 0", "D = 0", "E = 0", "F = 1", "G = 1", "H = 0"],
        tasks: [
          "Verilen girişlere göre devrenin çıkış değerini (Y) adım adım hesaplayınız.",
          "Lojik devre şemasını çiziniz."
        ]
      }
    ]
  };
})();
