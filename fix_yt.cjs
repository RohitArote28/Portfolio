const fs = require('fs');
const file = 'src/pages/CaseStudy/YoutubeReimaginedPage.jsx';

let c = fs.readFileSync(file, 'utf8');

// Colors
c = c.replace(/#ff0000/g, '#e3dac9');
c = c.replace(/#ff4444/g, '#c8ba9d');
c = c.replace(/#ff1a1a/g, '#e3dac9');
c = c.replace(/text-\[#fca5a5\]/g, 'text-[#c8ba9d]');
c = c.replace(/bg-red-500\/10/g, 'bg-white/[0.02]');
c = c.replace(/text-red-400/g, 'text-[#c8ba9d]');
c = c.replace(/from-red-500\/20 to-transparent/g, 'from-[#e3dac9]/20 to-transparent');
c = c.replace(/border-red-500\/30/g, 'border-white/5');

// Typography - Hero
c = c.replace(/text-\[clamp.*?\] font-bold tracking-tight text-white mb-6/g, 'text-[40px] md:text-[56px] font-semibold leading-[1.07] tracking-[-0.28px] text-white mb-6');
c = c.replace(/text-white font-bold text-\[15px\] md:text-\[16px\] mb-6/g, 'text-white font-semibold text-[21px] leading-[1.19] tracking-[0.231px] mb-6');

// Typography - Body / Lead / Section Heads
c = c.replace(/text-white font-bold text-3xl/g, 'text-[34px] font-[600] leading-[1.47] tracking-[-0.374px] text-white');
c = c.replace(/text-3xl font-medium text-white tracking-tight/g, 'text-[34px] font-[600] leading-[1.47] tracking-[-0.374px] text-white');
c = c.replace(/text-white text-3xl font-medium tracking-tight/g, 'text-[34px] font-[600] leading-[1.47] tracking-[-0.374px] text-white');
c = c.replace(/text-2xl font-semibold/g, 'text-[28px] font-normal leading-[1.14] tracking-[0.196px]');
c = c.replace(/text-white font-bold text-2xl/g, 'text-[21px] font-[600] leading-[1.19] tracking-[0.231px] text-white');
c = c.replace(/text-white font-bold text-\[20px\]/g, 'text-[21px] font-[600] leading-[1.19] tracking-[0.231px] text-white');
c = c.replace(/text-white font-bold text-\[22px\]/g, 'text-[21px] font-[600] leading-[1.19] tracking-[0.231px] text-white');
c = c.replace(/text-white font-medium text-\[22px\]/g, 'text-[21px] font-[600] leading-[1.19] tracking-[0.231px] text-white');

// Paragraphs
c = c.replace(/text-\[#c4c4c8\] text-\[15px\] md:text-\[16px\] leading-relaxed max-w-2xl/g, 'text-[#cccccc] text-[18px] md:text-[28px] font-normal leading-[1.14] tracking-[0.196px] max-w-2xl');
c = c.replace(/text-\[15px\] md:text-\[16px\] text-white\/60 max-w-2xl leading-relaxed/g, 'text-[#cccccc] text-[18px] md:text-[28px] font-normal leading-[1.14] tracking-[0.196px] max-w-2xl');
c = c.replace(/text-\[#d1d1d6\] text-\[15\.5px\](?: md:text-\[16px\])? leading-relaxed/g, 'text-[#cccccc] text-[17px] font-normal leading-[1.47] tracking-[-0.374px]');
c = c.replace(/text-\[#a1a1aa\] text-\[15px\] leading-relaxed/g, 'text-[#cccccc] text-[17px] font-normal leading-[1.47] tracking-[-0.374px]');
c = c.replace(/text-\[#d1d1d6\] text-\[17px\] leading-relaxed/g, 'text-[#cccccc] text-[17px] font-normal leading-[1.47] tracking-[-0.374px]');
c = c.replace(/text-\[#d1d1d6\] text-\[18px\] leading-snug/g, 'text-[#cccccc] text-[28px] font-normal leading-[1.14] tracking-[0.196px]');
c = c.replace(/text-\[#a1a1aa\] text-\[15\.5px\] leading-relaxed/g, 'text-[#cccccc] text-[17px] font-normal leading-[1.47] tracking-[-0.374px]');
c = c.replace(/text-\[#a1a1aa\] text-\[16px\] leading-relaxed/g, 'text-[#cccccc] text-[17px] font-normal leading-[1.47] tracking-[-0.374px]');
c = c.replace(/text-\[#d1d1d6\] text-\[15\.5px\] mb-10 max-w-5xl/g, 'text-[#cccccc] text-[17px] font-normal leading-[1.47] tracking-[-0.374px] mb-10 max-w-5xl');

// Cards Sub-titles / Strong
c = c.replace(/text-white font-semibold text-\[17px\]/g, 'text-[17px] font-[600] leading-[1.24] tracking-[-0.374px] text-white');
c = c.replace(/text-white font-bold text-\[15\.5px\]/g, 'text-[17px] font-[600] leading-[1.24] tracking-[-0.374px] text-white');
c = c.replace(/text-white font-semibold text-\[15\.5px\]/g, 'text-[17px] font-[600] leading-[1.24] tracking-[-0.374px] text-white');
c = c.replace(/text-white\/90 text-\[15px\] font-semibold/g, 'text-[17px] font-[600] leading-[1.24] tracking-[-0.374px] text-white');

// Captions / Tags
c = c.replace(/text-\[#a1a1aa\] text-\[14px\] leading-relaxed/g, 'text-[#cccccc] text-[14px] font-normal leading-[1.43] tracking-[-0.224px]');
c = c.replace(/text-white\/60 text-\[11px\] font-bold uppercase tracking-\[0\.15em\]/g, 'text-[#cccccc] text-[12px] uppercase tracking-[-0.12px] font-normal leading-[1.0]');
c = c.replace(/text-\[11px\] uppercase tracking-\[0\.2em\] text-\[#e3dac9\] font-bold/g, 'text-[#c8ba9d] text-[12px] uppercase tracking-[-0.12px] font-normal leading-[1.0]');
c = c.replace(/text-\[11px\] uppercase tracking-\[0\.2em\] text-\[#ff0000\] font-bold/g, 'text-[#e3dac9] text-[12px] uppercase tracking-[-0.12px] font-normal leading-[1.0]');
c = c.replace(/text-\[11px\] font-bold tracking-\[0\.2em\] text-\[#ff4444\] uppercase/g, 'text-[#c8ba9d] text-[12px] uppercase tracking-[-0.12px] font-normal leading-[1.0]');
c = c.replace(/text-\[10px\] uppercase tracking-widest font-bold text-\[#7a7a7a\]/g, 'text-[#7a7a7a] text-[12px] uppercase tracking-[-0.12px] font-normal leading-[1.0]');

c = c.replace(/border-white\/10/g, 'border-white/5');

// Images container radii
c = c.replace(/rounded-3xl/g, 'rounded-[18px]');
c = c.replace(/rounded-2xl/g, 'rounded-[18px]');
// The single product-shadow for inline card imagery: shadow-[0_4px_30px_rgba(0,0,0,0.22)]

fs.writeFileSync(file, c);
console.log('Fixed Youtube');
