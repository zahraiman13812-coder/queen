'use client';
import {useId} from 'react';

/** Original vector illustration, not a photograph or a purchasable product. */
export default function QueenFloatingBag(){
  const id=useId();
  const fill=(name:string)=>`url(#${id}-${name})`;
  return <div className="queen-bag-stage" aria-hidden="true">
    <div className="queen-bag-halo"/>
    <div className="queen-bag-ring queen-bag-ring-one"/><div className="queen-bag-ring queen-bag-ring-two"/>
    <div className="queen-bag-shadow"/>
    <div className="queen-bag-parallax"><div className="queen-bag-float"><div className="queen-bag-turn">
      <svg viewBox="0 0 360 330" fill="none" xmlns="http://www.w3.org/2000/svg" focusable="false">
        <defs>
          <linearGradient id={`${id}-leather`} x1="48" y1="104" x2="308" y2="298" gradientUnits="userSpaceOnUse"><stop stopColor="#A86434"/><stop offset=".42" stopColor="#75401F"/><stop offset="1" stopColor="#3B1C0E"/></linearGradient>
          <linearGradient id={`${id}-flap`} x1="120" y1="99" x2="217" y2="218" gradientUnits="userSpaceOnUse"><stop stopColor="#C1844A"/><stop offset=".35" stopColor="#95562B"/><stop offset="1" stopColor="#542B13"/></linearGradient>
          <linearGradient id={`${id}-side`} x1="273" y1="119" x2="319" y2="279" gradientUnits="userSpaceOnUse"><stop stopColor="#75401F"/><stop offset="1" stopColor="#30150B"/></linearGradient>
          <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FFF2D4"/><stop offset=".28" stopColor="#D4A56D"/><stop offset=".58" stopColor="#B87A35"/><stop offset=".8" stopColor="#F9DDA8"/><stop offset="1" stopColor="#8E501F"/></linearGradient>
          <linearGradient id={`${id}-handle`} x1="110" y1="16" x2="231" y2="138" gradientUnits="userSpaceOnUse"><stop stopColor="#542B13"/><stop offset=".43" stopColor="#B87A35"/><stop offset="1" stopColor="#542B13"/></linearGradient>
          <pattern id={`${id}-grain`} width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".6" fill="#FAF3E9" opacity=".15"/><circle cx="3.5" cy="3.4" r=".65" fill="#30150B" opacity=".19"/></pattern>
          <clipPath id={`${id}-front`}><path d="M77 126 Q65 130 60 153 L36 263 Q31 285 54 291 Q175 310 284 286 Q303 282 297 259 L276 147 Q273 129 255 125 Z"/></clipPath>
        </defs>
        <path d="M119 137 C119 65 139 33 181 33 C225 33 243 72 243 137" stroke="#48200E" strokeWidth="20" strokeLinecap="round"/>
        <path d="M114 130 C114 63 137 24 179 24 C221 24 239 65 239 130" stroke={fill('handle')} strokeWidth="18" strokeLinecap="round"/>
        <path d="M110 125 C110 64 135 26 179 26 C220 26 236 65 236 123" stroke="#D4A56D" strokeOpacity=".7" strokeWidth="1.7" strokeDasharray="3 4"/>
        <path d="M258 125 L291 140 Q305 147 309 169 L330 259 Q333 275 317 283 L282 289 Z" fill={fill('side')} stroke="#47210F" strokeWidth="2.5"/>
        <path d="M290 150 L308 269 Q309 276 299 279" stroke="#D4A56D" strokeOpacity=".55" strokeWidth="1.5" strokeDasharray="4 5"/>
        <path d="M77 126 Q65 130 60 153 L36 263 Q31 285 54 291 Q175 310 284 286 Q303 282 297 259 L276 147 Q273 129 255 125 Z" fill={fill('leather')} stroke="#47210F" strokeWidth="3"/>
        <g clipPath={`url(#${id}-front)`}><rect x="30" y="119" width="275" height="190" fill={fill('grain')}/><path d="M39 261 Q163 283 298 256 L300 296 H32Z" fill="#31160B" opacity=".13"/></g>
        <path d="M75 132 Q166 116 261 131 L270 179 Q272 200 252 211 Q165 236 76 209 Q58 204 60 184 Z" fill="#3F1D0D" opacity=".5" transform="translate(0 5)"/>
        <path d="M75 132 Q166 116 261 131 L270 179 Q272 200 252 211 Q165 236 76 209 Q58 204 60 184 Z" fill={fill('flap')} stroke="#542B13" strokeWidth="2"/>
        <path d="M75 132 Q166 116 261 131 L270 179 Q272 200 252 211 Q165 236 76 209 Q58 204 60 184 Z" fill={fill('grain')}/>
        <path d="M81 140 Q166 126 254 140 L262 180 Q264 195 248 203 Q165 225 80 201 Q67 197 69 183 Z" stroke="#E8D5C0" strokeOpacity=".8" strokeWidth="1.5" strokeDasharray="4 4"/>
        <path d="M65 225 L54 265 Q50 278 64 280 Q167 295 274 277 Q286 274 284 263 L276 224" stroke="#D4A56D" strokeOpacity=".72" strokeWidth="1.5" strokeDasharray="4 5"/>
        <rect x="100" y="119" width="26" height="38" rx="8" fill="#542B13"/><rect x="216" y="119" width="26" height="38" rx="8" fill="#542B13"/>
        <rect x="104" y="112" width="18" height="25" rx="6" stroke={fill('gold')} strokeWidth="5"/><rect x="220" y="112" width="18" height="25" rx="6" stroke={fill('gold')} strokeWidth="5"/>
        <rect x="146" y="203" width="47" height="44" rx="6" fill="#36190D" opacity=".5" transform="translate(0 3)"/>
        <rect x="146" y="201" width="47" height="44" rx="6" fill={fill('gold')} stroke="#9B612B" strokeWidth="1.2"/>
        <path d="M159 211 L162 215 L169 208 L176 215 L180 211 L178 218 H161Z" fill="#542B13"/>
        <text x="169.5" y="235" fontFamily="Georgia, serif" fontSize="21" textAnchor="middle" fill="#542B13">Q</text>
        <path d="M243 142 L257 200 L241 205 L225 148 Z" fill="#75401F" stroke="#B87A35" strokeWidth="1.4"/>
        <path d="M241 150 L252 194 L243 197 L231 151" stroke="#E8D5C0" strokeWidth="1" strokeDasharray="3 3"/>
        <circle cx="236" cy="148" r="3" fill={fill('gold')}/>
        <path d="M51 291 L76 296 L74 302 H54Z M263 291 L286 286 L285 296 H264Z" fill={fill('gold')}/>
      </svg>
    </div></div></div>
  </div>;
}
