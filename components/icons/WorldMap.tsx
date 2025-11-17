import React from 'react';

interface WorldMapProps extends React.SVGProps<SVGSVGElement> {
    selectedContinent?: string | null;
}

export const WorldMap: React.FC<WorldMapProps> = ({ selectedContinent, ...props }) => (
    <g fill="#1f2937" stroke="#0891b2" strokeWidth="0.5" {...props}>
        {/* North America */}
        <path d="M 334 116 C 302 114 278 112 250 112 C 220 112 208 116 198 126 C 188 136 182 152 180 162 C 178 172 178 186 182 198 C 186 210 196 226 210 236 C 224 246 250 252 278 254 C 306 256 348 252 384 242 C 420 232 444 220 452 210 C 460 200 460 184 452 166 C 444 148 430 134 416 126 C 402 118 366 118 334 116 Z" className={selectedContinent === 'north-america' ? 'continent-highlight' : ''} />
        {/* South America */}
        <path d="M 382 258 C 380 264 380 286 384 308 C 388 330 398 358 410 380 C 422 402 432 410 436 406 C 440 402 442 380 438 348 C 434 316 424 286 414 266 C 404 246 384 252 382 258 Z" className={selectedContinent === 'south-america' ? 'continent-highlight' : ''} />
        {/* Africa */}
        <path d="M 548 240 C 532 252 524 280 526 312 C 528 344 544 374 568 394 C 592 414 624 414 646 394 C 668 374 680 342 676 308 C 672 274 656 244 636 230 C 616 216 564 228 548 240 Z" className={selectedContinent === 'africa' ? 'continent-highlight' : ''} />
        {/* Europe */}
        <path d="M 566 138 C 556 142 550 156 552 170 C 554 184 564 200 578 208 C 592 216 618 214 640 202 C 662 190 678 172 682 156 C 686 140 676 130 658 126 C 640 122 576 134 566 138 Z" className={selectedContinent === 'europe' ? 'continent-highlight' : ''} />
        {/* Asia */}
        <path d="M 692 120 C 680 130 674 154 678 180 C 682 206 698 240 722 268 C 746 296 786 322 830 340 C 874 358 934 364 990 3