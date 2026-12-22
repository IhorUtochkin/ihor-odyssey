// Illustrated sample frames, shown until real photos are added (in /#admin or /public).
export const scenes: Record<string, string> = {
  coast: `<defs><linearGradient id="sc1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3550"/><stop offset=".55" stop-color="#e9a46a"/><stop offset=".62" stop-color="#f4c48c"/><stop offset="1" stop-color="#1a2230"/></linearGradient><radialGradient id="sc1s"><stop offset="0" stop-color="#fff3d6"/><stop offset="1" stop-color="#ffb066" stop-opacity="0"/></radialGradient></defs>
    <rect width="400" height="500" fill="url(#sc1)"/><circle cx="250" cy="300" r="90" fill="url(#sc1s)"/><circle cx="250" cy="300" r="26" fill="#fff1d6"/>
    <rect y="310" width="400" height="190" fill="#1b2533"/><path d="M0 312 L400 312" stroke="#ffd9a6" stroke-opacity=".7"/>
    <g stroke="#ffcf96" stroke-opacity=".5"><path d="M210 330 L290 330"/><path d="M225 350 L280 350"/><path d="M235 372 L268 372"/></g>
    <path d="M0 420 C 80 400 160 440 260 420 S 380 430 400 425 L400 500 L0 500 Z" fill="#0d1219"/>`,
  mountain: `<defs><linearGradient id="sc2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb6c8"/><stop offset=".6" stop-color="#d9c7ad"/><stop offset="1" stop-color="#5f6b4f"/></linearGradient></defs>
    <rect width="400" height="500" fill="url(#sc2)"/><g fill="#fff" opacity=".35"><ellipse cx="90" cy="110" rx="60" ry="10"/><ellipse cx="300" cy="80" rx="80" ry="12"/></g>
    <path d="M0 330 L60 300 L110 210 L330 200 L360 260 L400 280 L400 500 L0 500 Z" fill="#45503d"/>
    <path d="M110 210 L330 200 L320 230 L120 238 Z" fill="#5b6a4f"/><g stroke="#2f3829" stroke-opacity=".6"><path d="M140 240 L130 300"/><path d="M180 236 L172 310"/><path d="M230 234 L226 300"/><path d="M280 232 L286 296"/></g>
    <path d="M0 400 C 120 380 260 420 400 390 L400 500 L0 500 Z" fill="#2c3526"/>`,
  portrait: `<defs><radialGradient id="sc3" cx="65%" cy="30%" r="80%"><stop offset="0" stop-color="#f0a878"/><stop offset=".5" stop-color="#6a3a2a"/><stop offset="1" stop-color="#140c0a"/></radialGradient></defs>
    <rect width="400" height="500" fill="url(#sc3)"/>
    <path d="M200 120 C 250 120 280 160 280 210 C 280 262 248 300 205 300 C 160 300 128 262 128 210 C 128 160 155 120 200 120 Z" fill="#1a100c"/>
    <path d="M278 200 C 282 250 262 290 222 300" stroke="#ffcf96" stroke-width="4" fill="none" stroke-opacity=".8"/>
    <path d="M60 500 C 70 380 140 330 205 330 C 270 330 340 380 350 500 Z" fill="#1a100c"/><path d="M300 380 C 330 410 345 450 350 500" stroke="#ffcf96" stroke-width="3" fill="none" stroke-opacity=".6"/>`,
  event: `<defs><linearGradient id="sc4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#120d1c"/><stop offset="1" stop-color="#2a1530"/></linearGradient></defs>
    <rect width="400" height="500" fill="url(#sc4)"/>
    <g opacity=".9"><circle cx="70" cy="120" r="34" fill="#e2793a" opacity=".35"/><circle cx="200" cy="90" r="44" fill="#9cc3dd" opacity=".25"/><circle cx="320" cy="140" r="30" fill="#ffd08f" opacity=".35"/><circle cx="140" cy="200" r="22" fill="#ffd08f" opacity=".25"/><circle cx="280" cy="230" r="26" fill="#e2793a" opacity=".25"/></g>
    <path d="M150 40 L120 330 M250 40 L290 330" stroke="#ffd9a6" stroke-opacity=".15" stroke-width="18"/>
    <path d="M0 500 L0 390 Q 40 350 70 390 Q 100 340 140 385 Q 175 350 205 392 Q 240 345 275 388 Q 310 352 340 392 Q 370 360 400 380 L400 500 Z" fill="#07050a"/>`,
  bluehour: `<defs><linearGradient id="sc5" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1a33"/><stop offset=".6" stop-color="#3f5f8a"/><stop offset="1" stop-color="#0b1324"/></linearGradient></defs>
    <rect width="400" height="500" fill="url(#sc5)"/><g fill="#fff"><circle cx="60" cy="60" r="1.2"/><circle cx="150" cy="40" r="1"/><circle cx="330" cy="80" r="1.4"/><circle cx="260" cy="30" r="1"/></g>
    <rect y="300" width="400" height="200" fill="#0e1a2e"/><path d="M0 302 L400 302" stroke="#9cc3dd" stroke-opacity=".5"/>
    <path d="M280 300 L280 220 L290 210 L300 220 L300 300 Z" fill="#081120"/><circle cx="290" cy="208" r="5" fill="#ffd08f"/><path d="M290 208 L170 180 M290 208 L410 190" stroke="#ffd08f" stroke-opacity=".25" stroke-width="10"/>
    <g stroke="#ffd08f" stroke-opacity=".5"><path d="M275 320 L305 320"/><path d="M280 340 L300 340"/></g>`,
  dunes: `<defs><linearGradient id="sc6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9c48e"/><stop offset=".5" stop-color="#d49a5c"/><stop offset="1" stop-color="#5a3517"/></linearGradient></defs>
    <rect width="400" height="500" fill="url(#sc6)"/><circle cx="300" cy="120" r="34" fill="#fff4dc" opacity=".9"/>
    <path d="M0 300 C 100 250 180 290 260 260 C 320 240 370 260 400 250 L400 500 L0 500 Z" fill="#c07f44"/>
    <path d="M0 360 C 120 320 220 370 400 330 L400 500 L0 500 Z" fill="#9b5f2e"/><path d="M60 345 C 140 320 220 365 360 335" stroke="#ffe0b0" stroke-opacity=".5" fill="none"/>
    <path d="M0 430 C 140 400 260 450 400 420 L400 500 L0 500 Z" fill="#6b3d1a"/>`,
};
