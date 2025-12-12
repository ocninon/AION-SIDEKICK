window.DASHBOARD_SVG = `
<svg width="1200" height="750" viewBox="0 100 1200 760" xmlns="http://www.w3.org/2000/svg" class="dashboard-svg">
  <defs>
    <!-- Gradients -->
    <linearGradient id="glassGradient" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:rgba(255,255,255,0.15);stop-opacity:1" />
      <stop offset="100%" style="stop-color:rgba(255,255,255,0.05);stop-opacity:1" />
    </linearGradient>
    
    <!-- Segment Gradients -->
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#22d3ee"/><stop offset="100%" stop-color="#0ea5e9"/></linearGradient> <!-- Cyan -->
    <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#3b82f6"/><stop offset="100%" stop-color="#2563eb"/></linearGradient> <!-- Blue -->
    <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#6366f1"/><stop offset="100%" stop-color="#4f46e5"/></linearGradient> <!-- Indigo -->
    <linearGradient id="grad4" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#8b5cf6"/><stop offset="100%" stop-color="#7c3aed"/></linearGradient> <!-- Violet -->
    <linearGradient id="grad5" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#a855f7"/><stop offset="100%" stop-color="#9333ea"/></linearGradient> <!-- Purple -->
    <linearGradient id="grad6" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#d946ef"/><stop offset="100%" stop-color="#c026d3"/></linearGradient> <!-- Fuchsia -->

    <!-- Filters -->
    <filter id="dropshadow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="4"/>
        <feOffset dx="4" dy="6" result="offsetblur"/>
        <feComponentTransfer>
          <feFuncA type="linear" slope="0.4"/>
        </feComponentTransfer>
        <feMerge> 
          <feMergeNode/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
    </filter>
    
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="3" result="coloredBlur" />
      <feMerge>
        <feMergeNode in="coloredBlur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  <style>
    .svg-text-num { font-family: 'Outfit', sans-serif; font-weight: 700; fill: rgba(255,255,255,0.9); font-size: 36px; pointer-events: none; }
    .svg-text-title { font-family: 'Outfit', sans-serif; font-weight: 700; fill: #f8fafc; font-size: 18px; pointer-events: none; }
    .svg-text-desc { font-family: 'Inter', sans-serif; font-weight: 400; fill: rgba(255,255,255,0.8); font-size: 11px; pointer-events: none; }
    .svg-icon { fill: rgba(255,255,255,0.9); pointer-events: none; }
    
    .segment-path {
        stroke: white;
        stroke-width: 2;
        stroke-opacity: 0.1;
        transition: all 0.3s ease;
        filter: url(#dropshadow);
        cursor: pointer;
    }
    .segment-path:hover {
        transform: scale(1.02); /* Transforms need origin management, handled via group */
        filter: url(#glow);
        stroke-opacity: 0.5;
    }

    /* Center Bulb */
    .bulb-bg {
        fill: url(#glassGradient);
        stroke: #fcd34d;
        stroke-width: 2;
        filter: url(#dropshadow);
    }
    .center-group:hover .bulb-bg {
        fill: rgba(252, 211, 77, 0.2);
        filter: url(#glow);
    }
  </style>

  <!-- 
    Geometry:
    Center: 600, 600
    Inner Radius: 200
    Outer Radius: 450
    Segments: 6
    Start Angle: 180 deg (Left)
    End Angle: 360 deg (Right)
    Angle Per Segment: 30 deg
    Gap: 2 deg
  -->

  <g transform="translate(600, 600)">
    
    <!-- Segment 01: 180 to 210 (Experience) -->
    <g class="clickable-node" data-key="01">
        <!-- Path: Arc from 180 to 210. 
             M (R_in * cos180, R_in * sin180) ...
             Let's use a simpler transform approach for easy reading: Rotate each segment group.
             Each segment covers -90 to -60 degrees relative to 12 o'clock? No, let's keep it simple.
             Segment shape: Pie slice cut.
        -->
        <path d="M -450 0 A 450 450 0 0 1 -389.7 -225 L -173.2 -100 A 200 200 0 0 0 -200 0 Z" 
              fill="url(#grad1)" class="segment-path" />
        
        <!-- Text & Icon Group: Centered in segment approx angle 195 deg (-165)
             Radius ~ 325.
             X = 325 * cos(195) = -313
             Y = 325 * sin(195) = -84 (Wait coordinate system Y is down. 180 is left.)
             Standard SVG: 0 is Right (1,0). 180 is Left (-1,0). 270 is Top (0,-1).
             So standard angles:
             01: 180-210 -> Experience
             02: 210-240 -> Intelligence
             03: 240-270 -> Knowledge
             04: 270-300 -> Platform
             05: 300-330 -> Flow
             06: 330-360 -> Value
             
             Let's recalculate points for Path 01:
             Start: 180 deg. cos=-1, sin=0. Outer(-450,0). Inner(-200,0).
             End: 210 deg. cos=-0.866, sin=-0.5. Outer(-389.7, -225). Inner(-173.2, -100).
             Arc flag 0. Sweep flag 1.
             
             Center text at 195 deg.
             X = 325 * -0.966 = -314
             Y = 325 * -0.259 = -84
        -->
        <text x="-314" y="-120" text-anchor="middle" class="svg-text-num">01</text>
        <text x="-314" y="-90" text-anchor="middle" class="svg-text-title">EXPERIENCE</text>
        <text x="-314" y="-70" text-anchor="middle" class="svg-text-desc">Infinite Desk</text>
    </g>

    <!-- Segment 02: 210 to 240 (Intelligence) -->
    <g class="clickable-node" data-key="02">
        <!-- 210: (-389.7, -225) / (-173.2, -100)
             240: cos=-0.5, sin=-0.866. 
             Outer(-225, -389.7). Inner(-100, -173.2).
        -->
        <path d="M -389.7 -225 A 450 450 0 0 1 -225 -389.7 L -100 -173.2 A 200 200 0 0 0 -173.2 -100 Z" 
              fill="url(#grad2)" class="segment-path" />
        
        <!-- Text at 225 deg. cos=-0.707, sin=-0.707. R=325 -> (-230, -230) -->
        <text x="-230" y="-260" text-anchor="middle" class="svg-text-num">02</text>
        <text x="-230" y="-230" text-anchor="middle" class="svg-text-title">INTELLIGENCE</text>
        <text x="-230" y="-210" text-anchor="middle" class="svg-text-desc">AI Roles</text>
    </g>

    <!-- Segment 03: 240 to 270 (Knowledge) -->
    <g class="clickable-node" data-key="03">
        <!-- 240: (-225, -389.7) / (-100, -173.2)
             270: (0, -450) / (0, -200)
        -->
        <path d="M -225 -389.7 A 450 450 0 0 1 0 -450 L 0 -200 A 200 200 0 0 0 -100 -173.2 Z" 
              fill="url(#grad3)" class="segment-path" />
        
        <!-- Text at 255 deg. cos=-0.259, sin=-0.966. R=325 -> (-84, -314) -->
        <text x="-84" y="-344" text-anchor="middle" class="svg-text-num">03</text>
        <text x="-84" y="-314" text-anchor="middle" class="svg-text-title">KNOWLEDGE</text>
        <text x="-84" y="-294" text-anchor="middle" class="svg-text-desc">Docs & Search</text>
    </g>

    <!-- Segment 04: 270 to 300 (Platform) -->
    <g class="clickable-node" data-key="04">
        <!-- 270: (0, -450) / (0, -200)
             300: cos=0.5, sin=-0.866. (225, -389.7) / (100, -173.2)
        -->
        <path d="M 0 -450 A 450 450 0 0 1 225 -389.7 L 100 -173.2 A 200 200 0 0 0 0 -200 Z" 
              fill="url(#grad4)" class="segment-path" />
        
        <!-- Text at 285 deg. cos=0.259, sin=-0.966. R=325 -> (84, -314) -->
        <text x="84" y="-344" text-anchor="middle" class="svg-text-num">04</text>
        <text x="84" y="-314" text-anchor="middle" class="svg-text-title">PLATFORM</text>
        <text x="84" y="-294" text-anchor="middle" class="svg-text-desc">API & Engines</text>
    </g>

    <!-- Segment 05: 300 to 330 (Flow) -->
    <g class="clickable-node" data-key="05">
        <!-- 300: (225, -389.7) / (100, -173.2)
             330: cos=0.866, sin=-0.5. (389.7, -225) / (173.2, -100)
        -->
        <path d="M 225 -389.7 A 450 450 0 0 1 389.7 -225 L 173.2 -100 A 200 200 0 0 0 100 -173.2 Z" 
              fill="url(#grad5)" class="segment-path" />
        
        <!-- Text at 315 deg. cos=0.707, sin=-0.707. R=325 -> (230, -230) -->
        <text x="230" y="-260" text-anchor="middle" class="svg-text-num">05</text>
        <text x="230" y="-230" text-anchor="middle" class="svg-text-title">TYPICAL FLOW</text>
        <text x="230" y="-210" text-anchor="middle" class="svg-text-desc">Process Map</text>
    </g>

    <!-- Segment 06: 330 to 360 (Value) -->
    <g class="clickable-node" data-key="06">
        <!-- 330: (389.7, -225) / (173.2, -100)
             360: (450, 0) / (200, 0)
        -->
        <path d="M 389.7 -225 A 450 450 0 0 1 450 0 L 200 0 A 200 200 0 0 0 173.2 -100 Z" 
              fill="url(#grad6)" class="segment-path" />
        
        <!-- Text at 345 deg. cos=0.966, sin=-0.259. R=325 -> (314, -84) -->
        <text x="314" y="-120" text-anchor="middle" class="svg-text-num">06</text>
        <text x="314" y="-90" text-anchor="middle" class="svg-text-title">VALUE</text>
        <text x="314" y="-70" text-anchor="middle" class="svg-text-desc">Why It Matters</text>
    </g>


    <!-- CENTER CORE: AION-SIDEKICK -->
    <g class="clickable-node center-group" data-key="center">
        <!-- Replaced Bulb with PNG Image 
             Image matches file name: AION-SIDEKICK AI PLATFORM.png
             Size adjusted to fit approx 200px area
             Centered at 0, -60 relative to group (600,600)
        -->
        <image href="AION-SIDEKICK%20AI%20PLATFORM.png" x="-100" y="-160" width="200" height="200" />
        
        <!-- Text remains below -->
        
        <text x="0" y="110" text-anchor="middle" class="svg-text-title center-text-title" style="font-size: 24px;">AION-SIDEKICK</text>
        <text x="0" y="135" text-anchor="middle" class="svg-text-desc center-text-desc">AI Document Workspace</text>
    </g>

  </g>
</svg>
`;
