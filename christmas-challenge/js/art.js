/* Original SVG illustrations — editorial flat style in the challenge palette.
   C1X.art(key, label) returns an <svg> string with role="img" and a title. */
window.C1X = window.C1X || {};
(function () {
  var G = "#1F3B2D", G2 = "#2F5643", G3 = "#5E7D6A", B = "#7A1F2B", B2 = "#A3394A", C = "#F6EFE2", C2 = "#EAE0CC",
      AU = "#B8955A", AU2 = "#DCC08A", K = "#22201C", W = "#FFFDF8";

  function stars(seed) {
    var s = "", x = seed || 7;
    for (var i = 0; i < 7; i++) {
      x = (x * 9301 + 49297) % 233280; var px = 12 + (x / 233280) * 216;
      x = (x * 9301 + 49297) % 233280; var py = 10 + (x / 233280) * 40;
      s += "<circle cx='" + px.toFixed(1) + "' cy='" + py.toFixed(1) + "' r='1.2' fill='" + AU + "' opacity='.55'/>";
    }
    return s;
  }
  function frame(inner, bg, seed) {
    return "<rect width='240' height='160' rx='14' fill='" + (bg || C) + "'/>" + stars(seed) + inner;
  }

  var A = {
    /* ---------- idioms ---------- */
    candle: function () { return frame(
      "<rect x='40' y='104' width='160' height='8' rx='4' fill='" + G + "'/>" +
      "<rect x='58' y='86' width='124' height='18' rx='4' fill='" + W + "' stroke='" + K + "' stroke-width='1.5'/>" +
      "<path d='M58 92 q-6 2 -6 9' stroke='" + C2 + "' stroke-width='3' fill='none'/>" +
      "<path d='M182 92 q6 3 5 10' stroke='" + C2 + "' stroke-width='3' fill='none'/>" +
      "<path d='M46 95 c-12 -10 -4 -26 6 -34 c-2 12 10 14 4 26 c-2 5 -6 8 -10 8z' fill='" + AU + "'/>" +
      "<path d='M49 92 c-5 -6 -1 -14 3 -18 c0 7 6 8 2 14z' fill='" + B2 + "'/>" +
      "<path d='M194 95 c12 -10 4 -26 -6 -34 c2 12 -10 14 -4 26 c2 5 6 8 10 8z' fill='" + AU + "'/>" +
      "<path d='M191 92 c5 -6 1 -14 -3 -18 c0 7 -6 8 -2 14z' fill='" + B2 + "'/>" +
      "<circle cx='120' cy='40' r='14' fill='" + C2 + "'/><path d='M120 30 v10 l7 5' stroke='" + G + "' stroke-width='2.5' fill='none' stroke-linecap='round'/>" +
      "<text x='120' y='136' text-anchor='middle' font-family='Georgia,serif' font-size='11' fill='" + G3 + "' font-style='italic'>6 a.m. · · · 3 a.m.</text>", C, 3); },
    ducks: function () {
      var d = "", i;
      for (i = 0; i < 5; i++) {
        var x = 34 + i * 38;
        d += "<g transform='translate(" + x + ",70)'><ellipse cx='14' cy='26' rx='17' ry='11' fill='" + (i % 2 ? AU2 : W) + "' stroke='" + K + "' stroke-width='1.3'/>" +
          "<circle cx='26' cy='10' r='8' fill='" + (i % 2 ? AU2 : W) + "' stroke='" + K + "' stroke-width='1.3'/>" +
          "<path d='M33 9 l9 3 l-9 3z' fill='" + AU + "'/><circle cx='28' cy='8' r='1.4' fill='" + K + "'/>" +
          "<path d='M4 22 q8 -6 16 0' stroke='" + K + "' stroke-width='1.1' fill='none'/></g>";
      }
      return frame("<rect x='20' y='106' width='200' height='6' rx='3' fill='" + G + "'/>" + d +
        "<path d='M24 60 H216' stroke='" + AU + "' stroke-dasharray='3 5' stroke-width='1.5'/>" +
        "<text x='120' y='138' text-anchor='middle' font-family='Georgia,serif' font-size='11' fill='" + G3 + "' font-style='italic'>agenda · slides · figures · answers · coffee</text>", C, 11); },
    court: function () { return frame(
      "<path d='M30 120 L70 52 H170 L210 120 Z' fill='" + G2 + "'/>" +
      "<path d='M30 120 L70 52 H170 L210 120 Z' fill='none' stroke='" + W + "' stroke-width='2'/>" +
      "<path d='M50 86 H190' stroke='" + W + "' stroke-width='2'/><path d='M120 52 V120' stroke='" + W + "' stroke-width='1.5' opacity='.7'/>" +
      "<path d='M40 104 H200 M40 104 V96 M200 104 V96' stroke='" + C2 + "' stroke-width='3'/>" +
      "<path d='M44 99 H196' stroke='" + W + "' stroke-width='1' stroke-dasharray='2 3'/>" +
      "<circle cx='158' cy='114' r='7' fill='#D7E05A' stroke='" + K + "' stroke-width='1'/>" +
      "<path d='M153 111 q5 4 10 0' stroke='" + W + "' stroke-width='1' fill='none'/>" +
      "<text x='176' y='144' font-family='Georgia,serif' font-size='11' fill='" + B + "' font-style='italic'>your side</text>", C, 5); },
    redtape: function () { return frame(
      "<rect x='62' y='46' width='116' height='80' rx='3' fill='" + W + "' stroke='" + K + "' stroke-width='1.3' transform='rotate(-4 120 86)'/>" +
      "<rect x='68' y='40' width='116' height='80' rx='3' fill='" + C2 + "' stroke='" + K + "' stroke-width='1.3' transform='rotate(3 120 80)'/>" +
      "<rect x='64' y='44' width='112' height='80' rx='3' fill='" + W + "' stroke='" + K + "' stroke-width='1.3'/>" +
      "<path d='M78 60 H160 M78 70 H150 M78 80 H158 M78 90 H140 M78 100 H152' stroke='" + C2 + "' stroke-width='3'/>" +
      "<path d='M58 84 H182' stroke='" + B + "' stroke-width='9'/><path d='M120 40 V128' stroke='" + B + "' stroke-width='9'/>" +
      "<path d='M120 84 l-22 -18 q-6 10 4 20z M120 84 l22 -18 q6 10 -4 20z' fill='" + B2 + "'/>" +
      "<path d='M120 84 l-14 30 M120 84 l14 30' stroke='" + B + "' stroke-width='6' stroke-linecap='round'/>" +
      "<circle cx='120' cy='84' r='7' fill='" + B + "'/>" +
      "<circle cx='160' cy='112' r='9' fill='" + AU + "'/><text x='160' y='116' text-anchor='middle' font-size='9' fill='" + W + "' font-family='Georgia,serif'>✓</text>", C, 9); },
    skeleton: function () { return frame(
      "<rect x='70' y='26' width='100' height='112' rx='4' fill='" + G + "'/>" +
      "<rect x='76' y='32' width='44' height='100' fill='" + G2 + "'/>" +
      "<path d='M122 32 L168 26 V140 L122 132 Z' fill='" + G3 + "'/>" +
      "<circle cx='126' cy='82' r='2.5' fill='" + AU + "'/><circle cx='114' cy='82' r='2.5' fill='" + AU + "'/>" +
      "<path d='M150 70 q8 -2 10 6 M150 76 l16 4 M152 84 l14 2 M154 70 l4 -8 M160 70 l4 -6 M164 72 l6 -4' stroke='" + W + "' stroke-width='3.2' stroke-linecap='round' fill='none'/>" +
      "<path d='M100 132 v6 M140 132 v6' stroke='" + K + "' stroke-width='3'/>" +
      "<text x='196' y='60' font-family='Georgia,serif' font-size='18' fill='" + B + "'>sh…</text>", C, 13); },
    sink: function () { return frame(
      "<rect x='36' y='70' width='104' height='58' rx='8' fill='" + B + "'/>" +
      "<path d='M70 70 v-8 a6 6 0 0 1 6 -6 h24 a6 6 0 0 1 6 6 v8' stroke='" + K + "' stroke-width='3' fill='none'/>" +
      "<path d='M44 70 q20 -30 38 -12 q10 -24 30 -4 q14 -18 24 4' fill='" + AU2 + "' stroke='" + K + "' stroke-width='1.2'/>" +
      "<rect x='56' y='40' width='8' height='22' fill='" + G2 + "' transform='rotate(-20 60 50)'/>" +
      "<circle cx='96' cy='48' r='8' fill='" + W + "' stroke='" + K + "' stroke-width='1.2'/>" +
      "<path d='M112 46 l10 -14 l6 4 l-10 14z' fill='" + G + "'/>" +
      "<rect x='40' y='92' width='96' height='4' fill='" + AU + "'/>" +
      "<rect x='160' y='84' width='52' height='32' rx='3' fill='" + W + "' stroke='" + K + "' stroke-width='1.3'/>" +
      "<rect x='166' y='90' width='40' height='18' rx='6' fill='" + C2 + "'/>" +
      "<path d='M186 84 v-14 h10' stroke='" + K + "' stroke-width='2.5' fill='none'/>" +
      "<path d='M162 120 l46 -40 M162 80 l46 40' stroke='" + B2 + "' stroke-width='3' opacity='.85'/>", C, 17); },
    door: function () { return frame(
      "<rect x='70' y='24' width='88' height='116' fill='" + C2 + "' stroke='" + K + "' stroke-width='1.3'/>" +
      "<path d='M78 30 L128 36 V134 L78 140 Z' fill='" + G + "'/>" +
      "<rect x='84' y='44' width='32' height='30' fill='" + G2 + "'/><rect x='84' y='84' width='32' height='38' fill='" + G2 + "'/>" +
      "<circle cx='122' cy='88' r='3' fill='" + AU + "'/>" +
      "<rect x='128' y='34' width='26' height='100' fill='" + AU2 + "' opacity='.75'/>" +
      "<path d='M118 124 h40 q14 0 14 10 v4 h-56 z' fill='" + B + "'/>" +
      "<path d='M120 132 h48' stroke='" + W + "' stroke-width='1.5'/>" +
      "<path d='M150 124 q4 -10 14 -10' stroke='" + K + "' stroke-width='1.3' fill='none'/>", C, 19); },
    path: function () { return frame(
      "<path d='M40 140 C60 110 150 112 120 86 C96 66 168 64 150 44' stroke='" + AU2 + "' stroke-width='16' fill='none' stroke-linecap='round'/>" +
      "<path d='M40 140 C60 110 150 112 120 86 C96 66 168 64 150 44' stroke='" + W + "' stroke-width='2' stroke-dasharray='4 6' fill='none'/>" +
      "<rect x='138' y='22' width='34' height='26' fill='" + G + "'/><path d='M136 22 h38' stroke='" + G2 + "' stroke-width='4'/>" +
      "<circle cx='56' cy='70' r='18' fill='" + G2 + "'/><circle cx='190' cy='102' r='22' fill='" + G2 + "'/><circle cx='200' cy='60' r='12' fill='" + G3 + "'/>" +
      "<rect x='66' y='94' width='4' height='30' fill='" + K + "'/><path d='M68 96 h34 l6 6 l-6 6 h-34z' fill='" + B + "'/>" +
      "<text x='84' y='106' text-anchor='middle' font-size='7.5' fill='" + W + "' font-family='Arial,sans-serif'>THIS WAY</text>" +
      "<text x='155' y='16' text-anchor='middle' font-size='9' fill='" + B + "' font-family='Georgia,serif' font-style='italic'>dead end</text>", C, 23); },

    /* ---------- areas & hero ---------- */
    hero: function () { return "<rect width='240' height='160' rx='14' fill='" + G + "'/>" +
      "<circle cx='120' cy='80' r='54' fill='none' stroke='" + AU + "' stroke-width='1.5'/>" +
      "<circle cx='120' cy='80' r='46' fill='none' stroke='" + AU + "' stroke-width='.6' stroke-dasharray='2 4'/>" +
      "<path d='M120 30 l6 14 l15 1 l-12 9 l4 15 l-13 -8 l-13 8 l4 -15 l-12 -9 l15 -1z' fill='" + AU2 + "'/>" +
      "<path d='M78 112 q42 30 84 0' stroke='" + B2 + "' stroke-width='5' fill='none' stroke-linecap='round'/>" +
      "<circle cx='96' cy='121' r='6' fill='" + B + "'/><circle cx='144' cy='121' r='6' fill='" + B + "'/><circle cx='120' cy='128' r='6' fill='" + AU + "'/>" +
      "<text x='120' y='96' text-anchor='middle' font-family='Georgia,serif' font-size='30' fill='" + C + "'>C1</text>"; },
    vocab: function () { return frame(
      "<circle cx='104' cy='72' r='34' fill='" + W + "' stroke='" + G + "' stroke-width='6'/>" +
      "<path d='M128 98 l34 34' stroke='" + G + "' stroke-width='10' stroke-linecap='round'/>" +
      "<text x='104' y='80' text-anchor='middle' font-family='Georgia,serif' font-size='22' font-style='italic' fill='" + B + "'>idiom</text>" +
      "<text x='178' y='56' font-family='Georgia,serif' font-size='13' fill='" + AU + "'>Aa</text>", C, 29); },
    grammar: function () { return frame(
      "<rect x='54' y='74' width='132' height='10' rx='5' fill='" + K + "'/>" +
      "<rect x='40' y='54' width='16' height='50' rx='4' fill='" + B + "'/><rect x='58' y='60' width='12' height='38' rx='4' fill='" + B2 + "'/>" +
      "<rect x='184' y='54' width='16' height='50' rx='4' fill='" + B + "'/><rect x='170' y='60' width='12' height='38' rx='4' fill='" + B2 + "'/>" +
      "<text x='120' y='126' text-anchor='middle' font-family='Georgia,serif' font-size='13' fill='" + G + "'>had been + -ing</text>", C, 31); },
    uoe: function () { return frame(
      "<circle cx='84' cy='80' r='24' fill='none' stroke='" + AU + "' stroke-width='9'/>" +
      "<path d='M106 80 H190 M170 80 v16 M184 80 v12' stroke='" + AU + "' stroke-width='9' stroke-linecap='round'/>" +
      "<text x='84' y='86' text-anchor='middle' font-family='Georgia,serif' font-size='16' fill='" + G + "'>?</text>", C, 37); },
    reading: function () { return frame(
      "<path d='M48 60 q36 -14 72 0 v62 q-36 -14 -72 0z' fill='" + W + "' stroke='" + K + "' stroke-width='1.5'/>" +
      "<path d='M192 60 q-36 -14 -72 0 v62 q36 -14 72 0z' fill='" + W + "' stroke='" + K + "' stroke-width='1.5'/>" +
      "<path d='M60 72 q24 -8 48 0 M60 84 q24 -8 48 0 M60 96 q24 -8 48 0 M132 72 q24 -8 48 0 M132 84 q24 -8 48 0' stroke='" + C2 + "' stroke-width='3' fill='none'/>" +
      "<path d='M120 58 v66' stroke='" + B + "' stroke-width='3'/>" +
      "<path d='M70 54 a50 40 0 0 1 100 0' stroke='" + G + "' stroke-width='6' fill='none'/>" +
      "<rect x='60' y='50' width='16' height='26' rx='7' fill='" + G + "'/><rect x='164' y='50' width='16' height='26' rx='7' fill='" + G + "'/>" +
      "<path d='M150 108 q6 -6 12 0 t12 0' stroke='" + AU + "' stroke-width='2.5' fill='none'/>", C, 41); },
    speaking: function () { return frame(
      "<rect x='104' y='30' width='32' height='56' rx='16' fill='" + G + "'/>" +
      "<path d='M108 46 h24 M108 56 h24 M108 66 h24' stroke='" + G3 + "' stroke-width='2'/>" +
      "<path d='M92 68 a28 28 0 0 0 56 0' stroke='" + K + "' stroke-width='3' fill='none'/>" +
      "<path d='M120 96 v18 M100 116 h40' stroke='" + K + "' stroke-width='3' stroke-linecap='round'/>" +
      "<path d='M164 46 q10 14 0 28 M176 40 q16 20 0 40' stroke='" + AU + "' stroke-width='3' fill='none' stroke-linecap='round'/>" +
      "<path d='M76 46 q-10 14 0 28 M64 40 q-16 20 0 40' stroke='" + AU + "' stroke-width='3' fill='none' stroke-linecap='round'/>", C, 43); },
    escape: function () { return "<rect width='240' height='160' rx='14' fill='" + B + "'/>" + stars(47) +
      "<circle cx='120' cy='82' r='44' fill='" + C + "'/><circle cx='120' cy='82' r='38' fill='none' stroke='" + K + "' stroke-width='1.2'/>" +
      "<path d='M120 82 V54 M120 82 l18 -10' stroke='" + K + "' stroke-width='3.5' stroke-linecap='round'/>" +
      "<circle cx='120' cy='82' r='4' fill='" + B + "'/>" +
      "" +
      "<path d='M76 46 q-10 -18 10 -24 q10 14 -10 24z M164 46 q10 -18 -10 -24 q-10 14 10 24z' fill='" + G2 + "'/>" +
      "<circle cx='84' cy='38' r='4' fill='" + AU + "'/><circle cx='156' cy='38' r='4' fill='" + AU + "'/>"; },

    /* ---------- speaking & escape scenes ---------- */
    interview: function () { return frame(
      "<rect x='30' y='96' width='180' height='8' rx='3' fill='" + G + "'/>" +
      "<circle cx='70' cy='66' r='12' fill='" + C2 + "' stroke='" + K + "' stroke-width='1.2'/><rect x='56' y='78' width='28' height='18' rx='6' fill='" + B + "'/>" +
      "<circle cx='170' cy='66' r='12' fill='" + C2 + "' stroke='" + K + "' stroke-width='1.2'/><rect x='156' y='78' width='28' height='18' rx='6' fill='" + G2 + "'/>" +
      "<ellipse cx='122' cy='122' rx='22' ry='10' fill='" + AU + "'/><circle cx='142' cy='112' r='8' fill='" + AU + "'/>" +
      "<path d='M146 106 l6 -6 l2 8z' fill='" + AU + "'/><circle cx='145' cy='111' r='1.3' fill='" + K + "'/>" +
      "<rect x='148' y='114' width='14' height='10' fill='" + W + "' stroke='" + K + "' stroke-width='.8' transform='rotate(18 155 119)'/>", C, 51); },
    loft: function () { return frame(
      "<path d='M30 70 L120 20 L210 70 Z' fill='" + G + "'/><path d='M50 70 L120 32 L190 70 Z' fill='" + G2 + "'/>" +
      "<rect x='92' y='46' width='26' height='20' fill='" + AU2 + "'/><path d='M105 46 v20 M92 56 h26' stroke='" + G + "' stroke-width='2'/>" +
      "<rect x='40' y='70' width='160' height='70' fill='" + C2 + "'/>" +
      "<rect x='70' y='92' width='38' height='30' fill='" + AU + "'/><path d='M70 100 h38' stroke='" + K + "' stroke-width='1'/>" +
      "<rect x='124' y='100' width='44' height='22' fill='" + B + "'/>" +
      "<path d='M132 94 l20 -4 l2 6 l-20 4z' fill='" + W + "' stroke='" + K + "' stroke-width='.8'/>" +
      "<path d='M140 90 q8 -10 18 -6' stroke='" + B2 + "' stroke-width='1.2' fill='none'/>", C, 53); },
    kayak: function () { return frame(
      "<rect x='0' y='94' width='240' height='66' fill='" + G3 + "' opacity='.35'/>" +
      "<path d='M0 100 q30 -6 60 0 t60 0 t60 0 t60 0' stroke='" + G + "' stroke-width='2' fill='none'/>" +
      "<path d='M150 96 q20 -30 60 -26 q10 10 30 6 v20z' fill='" + AU2 + "'/>" +
      "<path d='M70 102 q40 12 80 0 q-40 -8 -80 0z' fill='" + B + "'/>" +
      "<circle cx='104' cy='88' r='7' fill='" + C2 + "' stroke='" + K + "' stroke-width='1'/><rect x='99' y='94' width='10' height='8' fill='" + G2 + "'/>" +
      "<path d='M86 78 l40 22' stroke='" + K + "' stroke-width='2.5'/>" +
      "<circle cx='196' cy='40' r='16' fill='" + AU + "' opacity='.8'/>" +
      "<path d='M30 128 q14 -8 28 0 M140 136 q14 -8 28 0' stroke='" + W + "' stroke-width='2' fill='none'/>", C, 59); },
    table: function () { return frame(
      "<ellipse cx='120' cy='104' rx='92' ry='22' fill='" + B + "'/>" +
      "<ellipse cx='120' cy='100' rx='86' ry='18' fill='" + W + "'/>" +
      "<ellipse cx='120' cy='96' rx='22' ry='10' fill='" + AU + "'/><path d='M104 92 q16 -14 32 0' fill='" + AU2 + "'/>" +
      "<circle cx='62' cy='96' r='7' fill='" + C2 + "' stroke='" + K + "'/><circle cx='178' cy='96' r='7' fill='" + C2 + "' stroke='" + K + "'/>" +
      "<circle cx='44' cy='60' r='10' fill='" + C2 + "' stroke='" + K + "'/><circle cx='80' cy='52' r='10' fill='" + C2 + "' stroke='" + K + "'/>" +
      "<circle cx='160' cy='52' r='10' fill='" + C2 + "' stroke='" + K + "'/><circle cx='196' cy='60' r='10' fill='" + C2 + "' stroke='" + K + "'/>" +
      "<path d='M88 40 l8 -8 M152 40 l-8 -8' stroke='" + B2 + "' stroke-width='2.5' stroke-linecap='round'/>" +
      "<text x='120' y='40' text-anchor='middle' font-family='Georgia,serif' font-size='16' fill='" + B + "'>!?</text>", C, 61); },
    handshake: function () { return frame(
      "<path d='M30 96 h50 l26 -12 l30 6 l16 14 h48' stroke='none' fill='none'/>" +
      "<rect x='24' y='84' width='56' height='22' rx='4' fill='" + G + "'/>" +
      "<rect x='160' y='84' width='56' height='22' rx='4' fill='" + B + "'/>" +
      "<path d='M78 86 q20 -14 42 -4 q22 -10 42 4 l-4 18 q-20 10 -40 2 q-20 8 -38 -2z' fill='" + AU2 + "' stroke='" + K + "' stroke-width='1.3'/>" +
      "<path d='M104 90 q12 6 24 0 M100 98 q14 6 30 0' stroke='" + K + "' stroke-width='1' fill='none'/>" +
      "<circle cx='120' cy='48' r='16' fill='" + AU + "'/><text x='120' y='54' text-anchor='middle' font-family='Georgia,serif' font-size='16' fill='" + W + "'>€</text>", C, 67); },
    house: function () { return frame(
      "<path d='M60 70 L120 30 L180 70 Z' fill='" + B + "'/>" +
      "<rect x='70' y='70' width='100' height='66' fill='" + W + "' stroke='" + K + "' stroke-width='1.3'/>" +
      "<rect x='110' y='100' width='20' height='36' fill='" + G + "'/>" +
      "<rect x='80' y='82' width='20' height='16' fill='" + AU2 + "'/><rect x='140' y='82' width='20' height='16' fill='" + AU2 + "'/>" +
      "<rect x='186' y='92' width='4' height='44' fill='" + K + "'/><rect x='176' y='78' width='38' height='20' fill='" + G2 + "'/>" +
      "<text x='195' y='92' text-anchor='middle' font-size='7.5' fill='" + W + "' font-family='Arial,sans-serif'>FOR SALE</text>", C, 71); },
    desk: function () { return frame(
      "<rect x='30' y='92' width='180' height='8' fill='" + G + "'/><rect x='40' y='100' width='6' height='36' fill='" + G + "'/><rect x='194' y='100' width='6' height='36' fill='" + G + "'/>" +
      "<rect x='70' y='60' width='44' height='30' rx='2' fill='" + K + "'/><rect x='74' y='64' width='36' height='22' fill='" + G3 + "'/>" +
      "<rect x='132' y='70' width='18' height='22' rx='3' fill='" + W + "' stroke='" + K + "'/><path d='M150 76 q8 2 0 10' stroke='" + K + "' fill='none'/>" +
      "<path d='M160 86 h30 v6 h-30z' fill='" + AU2 + "'/><path d='M162 80 h26 v6 h-26z' fill='" + B2 + "'/>" +
      "<text x='60' y='44' font-family='Georgia,serif' font-size='14' fill='" + B + "'>♪</text><text x='170' y='52' font-family='Georgia,serif' font-size='12' fill='" + AU + "'>✎</text>", C, 73); },
    books: function () { return frame(
      "<rect x='60' y='60' width='20' height='70' fill='" + B + "'/><rect x='82' y='50' width='16' height='80' fill='" + G + "'/>" +
      "<rect x='100' y='66' width='22' height='64' fill='" + AU + "'/><rect x='124' y='56' width='14' height='74' fill='" + G2 + "'/>" +
      "<rect x='140' y='72' width='20' height='58' fill='" + B2 + "' transform='rotate(10 150 100)'/>" +
      "<text x='190' y='70' font-family='Georgia,serif' font-size='26' fill='" + G + "'>你</text><text x='184' y='110' font-family='Georgia,serif' font-size='20' fill='" + AU + "'>好</text>", C, 79); },
    cabin: function () { return frame(
      "<path d='M10 130 L70 50 L100 90 L130 40 L230 130Z' fill='" + G3 + "'/>" +
      "<path d='M120 54 l10 -14 l10 14 l-6 -2 l-4 6 l-4 -6z' fill='" + W + "'/>" +
      "<rect x='112' y='60' width='34' height='22' fill='" + B + "'/><path d='M108 62 L129 46 L150 62' fill='" + G + "'/>" +
      "<rect x='124' y='68' width='8' height='14' fill='" + AU2 + "'/>" +
      "<path d='M150 80 l10 -6 l8 4 l12 -8' stroke='" + K + "' stroke-width='1' fill='none'/>", C, 83); },
    gossip: function () { return frame(
      "<circle cx='82' cy='70' r='18' fill='" + C2 + "' stroke='" + K + "' stroke-width='1.3'/><rect x='64' y='90' width='36' height='40' rx='10' fill='" + G + "'/>" +
      "<circle cx='158' cy='70' r='18' fill='" + C2 + "' stroke='" + K + "' stroke-width='1.3'/><rect x='140' y='90' width='36' height='40' rx='10' fill='" + B + "'/>" +
      "<path d='M96 62 q12 -4 18 2' stroke='" + K + "' stroke-width='1.3' fill='none'/>" +
      "<rect x='96' y='26' width='54' height='22' rx='10' fill='" + W + "' stroke='" + K + "' stroke-width='1'/>" +
      "<text x='123' y='41' text-anchor='middle' font-family='Georgia,serif' font-size='11' font-style='italic' fill='" + B + "'>psst…</text>", C, 89); },
    bedsit: function () { return frame(
      "<rect x='34' y='40' width='172' height='96' fill='" + W + "' stroke='" + K + "' stroke-width='1.3'/>" +
      "<rect x='44' y='96' width='60' height='22' rx='4' fill='" + B + "'/><rect x='44' y='90' width='18' height='10' rx='3' fill='" + C2 + "'/>" +
      "<rect x='116' y='86' width='34' height='32' fill='" + G + "'/><circle cx='126' cy='94' r='3' fill='" + AU + "'/><circle cx='140' cy='94' r='3' fill='" + AU + "'/>" +
      "<rect x='160' y='52' width='36' height='66' fill='" + AU2 + "'/><path d='M160 74 h36 M160 96 h36' stroke='" + K + "' stroke-width='1'/>" +
      "<rect x='60' y='54' width='30' height='22' fill='" + G3 + "'/>", C, 97); },
    tree: function () { return frame(
      "<path d='M120 136 V78 M120 100 L86 74 M120 92 L156 66 M86 74 L66 56 M86 74 L96 50 M156 66 L176 48 M156 66 L148 44' stroke='" + G + "' stroke-width='4' stroke-linecap='round' fill='none'/>" +
      "<circle cx='66' cy='52' r='9' fill='" + AU + "'/><circle cx='96' cy='46' r='9' fill='" + B2 + "'/><circle cx='176' cy='44' r='9' fill='" + B2 + "'/><circle cx='148' cy='40' r='9' fill='" + AU + "'/>" +
      "<circle cx='120' cy='74' r='10' fill='" + G3 + "'/>", C, 101); },
    tools: function () { return frame(
      "<path d='M60 110 L120 50' stroke='" + G + "' stroke-width='8' stroke-linecap='round'/><path d='M112 42 l16 -6 l6 6 l-6 16z' fill='" + K + "'/>" +
      "<path d='M150 40 l-12 12 l8 8 l12 -12' fill='" + AU + "'/><path d='M146 56 L186 112' stroke='" + B + "' stroke-width='8' stroke-linecap='round'/>" +
      "<path d='M96 126 h48 l-6 -16 h-36z' fill='" + K + "'/><rect x='108' y='96' width='24' height='14' fill='" + K + "'/>" +
      "<text x='120' y='106' text-anchor='middle' font-family='Georgia,serif' font-size='8' fill='" + W + "'>MA</text>", C, 103); },
    mountain: function () { return frame(
      "<path d='M10 134 L80 50 L110 86 L150 34 L230 134Z' fill='" + G + "'/>" +
      "<path d='M138 50 L150 34 L164 52 L156 48 L150 56 L144 48Z' fill='" + W + "'/><path d='M70 62 L80 50 L90 62 L84 60 L80 66Z' fill='" + W + "'/>" +
      "<path d='M150 34 v-12 l12 4 l-12 4' fill='" + B + "' stroke='" + K + "' stroke-width='.8'/>" +
      "<path d='M110 86 L132 110 L118 134' stroke='" + AU + "' stroke-width='1.5' stroke-dasharray='3 3' fill='none'/>", C, 107); },
    turkey: function () { return frame(
      "<ellipse cx='120' cy='112' rx='70' ry='14' fill='" + W + "' stroke='" + K + "' stroke-width='1.2'/>" +
      "<ellipse cx='120' cy='96' rx='42' ry='24' fill='" + AU + "'/><path d='M90 86 q30 -22 60 0' fill='" + AU2 + "'/>" +
      "<path d='M76 96 l-14 -12 M164 96 l14 -12' stroke='" + AU + "' stroke-width='8' stroke-linecap='round'/>" +
      "<circle cx='60' cy='82' r='6' fill='" + W + "'/><circle cx='180' cy='82' r='6' fill='" + W + "'/>" +
      "<path d='M100 44 l10 10 M140 44 l-10 10 M120 36 v14' stroke='" + B2 + "' stroke-width='3' stroke-linecap='round'/>", C, 109); },
    briefcase: function () { return frame(
      "<rect x='70' y='66' width='100' height='64' rx='6' fill='" + B + "'/>" +
      "<path d='M100 66 v-10 a6 6 0 0 1 6 -6 h28 a6 6 0 0 1 6 6 v10' stroke='" + K + "' stroke-width='4' fill='none'/>" +
      "<rect x='70' y='88' width='100' height='6' fill='" + AU + "'/><rect x='112' y='84' width='16' height='14' rx='2' fill='" + AU2 + "'/>" +
      "<path d='M178 62 l14 -16 M184 76 l20 -4 M180 54 l4 -18' stroke='" + G3 + "' stroke-width='3' stroke-linecap='round'/>", C, 113); },
    compass: function () { return frame(
      "<circle cx='120' cy='82' r='42' fill='" + W + "' stroke='" + G + "' stroke-width='6'/>" +
      "<path d='M120 46 l10 36 l-10 36 l-10 -36z' fill='" + C2 + "'/><path d='M120 46 l10 36 h-20z' fill='" + B + "'/>" +
      "<circle cx='120' cy='82' r='4' fill='" + K + "'/>" +
      "<text x='120' y='38' text-anchor='middle' font-family='Georgia,serif' font-size='10' fill='" + G + "'>N</text>", C, 127); },
    envelope: function () { return frame(
      "<rect x='50' y='46' width='140' height='86' rx='4' fill='" + W + "' stroke='" + K + "' stroke-width='1.3'/>" +
      "<path d='M50 50 L120 98 L190 50' stroke='" + K + "' stroke-width='1.3' fill='" + C2 + "'/>" +
      "<circle cx='120' cy='98' r='12' fill='" + B + "'/><text x='120' y='103' text-anchor='middle' font-family='Georgia,serif' font-size='13' fill='" + W + "'>!</text>", C, 131); },
    files: function () { return frame(
      "<path d='M50 50 h40 l8 8 h92 v70 h-140z' fill='" + AU + "'/><path d='M50 64 h140 v64 h-140z' fill='" + AU2 + "'/>" +
      "<rect x='64' y='76' width='50' height='40' fill='" + W + "' stroke='" + K + "' stroke-width='.8'/><circle cx='80' cy='90' r='7' fill='" + C2 + "' stroke='" + K + "' stroke-width='.8'/>" +
      "<path d='M92 86 h16 M92 94 h14 M70 106 h38' stroke='" + G3 + "' stroke-width='2'/>" +
      "<text x='160' y='104' text-anchor='middle' font-family='Georgia,serif' font-size='12' fill='" + B + "' font-weight='bold'>CONFIDENTIAL</text>", C, 137); },
    shredder: function () { return frame(
      "<rect x='70' y='70' width='100' height='60' rx='6' fill='" + G + "'/><rect x='74' y='64' width='92' height='10' rx='3' fill='" + K + "'/>" +
      "<path d='M90 66 v-30 M100 66 v-24 M110 66 v-34 M120 66 v-20 M130 66 v-30 M140 66 v-26 M150 66 v-32' stroke='" + W + "' stroke-width='7'/>" +
      "<text x='120' y='108' text-anchor='middle' font-family='Georgia,serif' font-size='16' fill='" + AU2 + "'>A · T · T · ? · ?</text>", C, 139); },
    camera: function () { return frame(
      "<path d='M60 52 h84 l18 14 v20 l-18 14 h-84z' fill='" + K + "'/><circle cx='150' cy='76' r='10' fill='" + G3 + "'/><circle cx='150' cy='76' r='4' fill='" + B2 + "'/>" +
      "<rect x='40' y='60' width='22' height='10' fill='" + G2 + "'/>" +
      "<path d='M70 120 q10 -12 20 0 t20 0 t20 0 t20 0' stroke='" + AU + "' stroke-width='3' fill='none'/>", C, 149); },
    plan: function () { return frame(
      "<rect x='40' y='30' width='160' height='104' fill='" + W + "' stroke='" + G + "' stroke-width='3'/>" +
      "<path d='M120 30 v60 M40 90 h110 M150 90 v44 M90 90 v44' stroke='" + G + "' stroke-width='2.5'/>" +
      "<text x='80' y='64' text-anchor='middle' font-size='9' font-family='Arial,sans-serif' fill='" + G + "'>HALL</text>" +
      "<text x='160' y='64' text-anchor='middle' font-size='9' font-family='Arial,sans-serif' fill='" + G + "'>OFFICE</text>" +
      "<text x='65' y='116' text-anchor='middle' font-size='8' font-family='Arial,sans-serif' fill='" + G + "'>KITCHEN</text>" +
      "<text x='120' y='116' text-anchor='middle' font-size='8' font-family='Arial,sans-serif' fill='" + B + "'>? ? ?</text>" +
      "<rect x='112' y='98' width='12' height='8' fill='" + AU + "'/>", C, 151); },
    clock: function () { return A.escape(); }
  };

  C1X.art = function (key, label) {
    var f = A[key] || A.hero;
    return "<svg viewBox='0 0 240 160' role='img' aria-label='" + (label || key).replace(/'/g, "’") + "' xmlns='http://www.w3.org/2000/svg'>" + f() + "</svg>";
  };
})();
