import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { sceneInput } = await request.json();

  // Generate comprehensive VFX breakdown based on scene description
  const vfxBreakdown = generateVFXBreakdown(sceneInput);

  return NextResponse.json(vfxBreakdown);
}

function generateVFXBreakdown(sceneInput: string) {
  const analysisKeywords = sceneInput.toLowerCase();

  // Analyze scene for environment type
  const isForest = /forest|tree|jungle|woods/i.test(sceneInput);
  const isCity = /city|urban|street|building/i.test(sceneInput);
  const isSpace = /space|galaxy|cosmos|stars/i.test(sceneInput);
  const isUnderwater = /underwater|ocean|sea|water/i.test(sceneInput);

  // Analyze lighting conditions
  const isTwilight = /twilight|dusk|sunset|dawn/i.test(sceneInput);
  const isNight = /night|dark|moonlight/i.test(sceneInput);
  const isDaytime = /day|sunlight|bright/i.test(sceneInput);

  // Analyze effects needed
  const hasFire = /fire|flame|burn|explosion/i.test(sceneInput);
  const hasSmoke = /smoke|fog|mist|haze/i.test(sceneInput);
  const hasMagic = /magic|spell|energy|mystical|glow/i.test(sceneInput);
  const hasRain = /rain|storm|weather/i.test(sceneInput);
  const hasParticles = /particle|dust|sparkle|ember/i.test(sceneInput);

  return {
    sceneAnalysis: {
      title: "सीन विश्लेषण / Scene Analysis",
      description: generateSceneDescription(sceneInput, isForest, isCity, isSpace, isUnderwater),
      mood: determineMood(sceneInput),
      complexity: "High",
    },

    stages: [
      {
        title: "1. सीन लेआउट आणि एन्व्हायर्नमेंट सेटअप / Scene Layout & Environment Setup",
        titleMr: "सीन लेआउट आणि एन्व्हायर्नमेंट सेटअप",
        titleEn: "Scene Layout & Environment Setup",
        items: [
          {
            label: "Environment Type",
            labelMr: "एन्व्हायर्नमेंट प्रकार",
            value: determineEnvironment(isForest, isCity, isSpace, isUnderwater),
          },
          {
            label: "Ground Plane",
            labelMr: "ग्राउंड प्लेन",
            value: "10m x 10m grid, subtle height variation with displacement",
          },
          {
            label: "Asset Scale",
            labelMr: "असेट स्केल",
            value: "1 unit = 1 meter (real-world scale)",
          },
          {
            label: "Atmosphere",
            labelMr: "वातावरण",
            value: hasSmoke || hasMagic ? "Volumetric fog enabled, density: 0.03-0.08" : "Clear atmosphere with depth haze",
          },
          {
            label: "Background Elements",
            labelMr: "बॅकग्राउंड एलिमेंट्स",
            value: generateBackgroundElements(isForest, isCity, isSpace, isUnderwater),
          },
        ],
      },

      {
        title: "2. पार्टिकल सिम्युलेशन / Particle Simulation",
        titleMr: "पार्टिकल सिम्युलेशन",
        titleEn: "Particle Simulation",
        items: generateParticleSimulation(hasFire, hasSmoke, hasMagic, hasRain, hasParticles),
      },

      {
        title: "3. लाइटिंग आणि शॅडो / Lighting & Shadows",
        titleMr: "लाइटिंग आणि शॅडो",
        titleEn: "Lighting & Shadows",
        items: generateLighting(isTwilight, isNight, isDaytime, hasMagic),
      },

      {
        title: "4. कॅमेरा अँगल्स आणि मूव्हमेंट / Camera Angles & Movement",
        titleMr: "कॅमेरा अँगल्स आणि मूव्हमेंट",
        titleEn: "Camera Angles & Movement",
        items: [
          {
            label: "Camera Type",
            labelMr: "कॅमेरा प्रकार",
            value: "Cinematic 35mm equivalent (24-70mm focal range)",
          },
          {
            label: "Primary Angle",
            labelMr: "मुख्य अँगल",
            value: analysisKeywords.includes('orbit') ? "Orbital: 360° rotation around subject" :
                   analysisKeywords.includes('crane') ? "Crane shot: Vertical movement with tilt" :
                   "Medium wide shot with slight parallax",
          },
          {
            label: "Focal Length",
            labelMr: "फोकल लेंथ",
            value: "35mm for wide context, 50mm for natural perspective",
          },
          {
            label: "Depth of Field",
            labelMr: "डेप्थ ऑफ फील्ड",
            value: "f/2.8 aperture, focus distance: 3-5m, bokeh enabled",
          },
          {
            label: "Camera Movement",
            labelMr: "कॅमेरा मूव्हमेंट",
            value: "Smooth easing curve (ease-in-out), 8-12 second duration",
          },
          {
            label: "Motion Blur",
            labelMr: "मोशन ब्लर",
            value: "Enabled, shutter speed: 1/48s (180° shutter angle)",
          },
        ],
      },

      {
        title: "5. कॅरेक्टर अॅनिमेशन आणि रिगिंग / Character Animation & Rigging",
        titleMr: "कॅरेक्टर अॅनिमेशन आणि रिगिंग",
        titleEn: "Character Animation & Rigging",
        items: [
          {
            label: "Character Rig",
            labelMr: "कॅरेक्टर रिग",
            value: /character|warrior|person|hero/i.test(sceneInput) ?
                   "Full humanoid rig with IK/FK spine, facial controls" :
                   "Not applicable - no characters detected",
          },
          {
            label: "Animation Style",
            labelMr: "अॅनिमेशन स्टाइल",
            value: /warrior|hero|fight/i.test(sceneInput) ?
                   "Hero pose with subtle weight shift, breathing cycles" :
                   "Ambient motion - swaying, idle movements",
          },
          {
            label: "Cloth/Hair Simulation",
            labelMr: "कापड/केस सिम्युलेशन",
            value: "Enabled with wind force field (strength: 0.5-2.0)",
          },
          {
            label: "Motion Capture",
            labelMr: "मोशन कॅप्चर",
            value: "Keyframe animation with natural interpolation curves",
          },
        ],
      },

      {
        title: "6. कम्पोझिटिंग आणि कलर ग्रेडिंग / Compositing & Color Grading",
        titleMr: "कम्पोझिटिंग आणि कलर ग्रेडिंग",
        titleEn: "Compositing & Color Grading",
        items: generateCompositing(isTwilight, isNight, isDaytime, hasMagic),
      },

      {
        title: "7. रेंडर सेटिंग्ज / Render Settings",
        titleMr: "रेंडर सेटिंग्ज",
        titleEn: "Render Settings",
        items: [
          {
            label: "Resolution",
            labelMr: "रेझोल्यूशन",
            value: "3840x2160 (4K UHD) or 1920x1080 (Full HD)",
          },
          {
            label: "Frame Rate",
            labelMr: "फ्रेम रेट",
            value: "24 fps (cinematic) or 30 fps (broadcast)",
          },
          {
            label: "Render Engine",
            labelMr: "रेंडर इंजिन",
            value: "Cycles/Arnold - Path tracing with denoising",
          },
          {
            label: "Samples",
            labelMr: "सॅम्पल्स",
            value: "256-512 samples (balance quality/time)",
          },
          {
            label: "Denoising",
            labelMr: "डिनॉइजिंग",
            value: "AI-based denoiser (OptiX/OIDN) - high quality mode",
          },
          {
            label: "Color Space",
            labelMr: "कलर स्पेस",
            value: "ACEScg workflow, output: sRGB / Rec.709",
          },
          {
            label: "Bit Depth",
            labelMr: "बिट डेप्थ",
            value: "16-bit or 32-bit EXR for compositing passes",
          },
        ],
      },

      {
        title: "8. एक्स्पोर्ट फॉर्मॅट आणि ऑप्टिमायझेशन / Export Format & Optimization",
        titleMr: "एक्स्पोर्ट फॉर्मॅट आणि ऑप्टिमायझेशन",
        titleEn: "Export Format & Optimization",
        items: [
          {
            label: "Master Format",
            labelMr: "मास्टर फॉर्मॅट",
            value: "OpenEXR (multilayer) - preserves all render passes",
          },
          {
            label: "Delivery Format",
            labelMr: "डिलिव्हरी फॉर्मॅट",
            value: "ProRes 4444 XQ (with alpha) or H.264 (high bitrate)",
          },
          {
            label: "Render Passes",
            labelMr: "रेंडर पासेस",
            value: "Beauty, Diffuse, Specular, Emission, Shadow, AO, Z-depth, Object ID",
          },
          {
            label: "Optimization Tips",
            labelMr: "ऑप्टिमायझेशन टिप्स",
            value: "Use render layers, enable adaptive sampling, cache simulations",
          },
          {
            label: "File Organization",
            labelMr: "फाइल संघटना",
            value: "Project/Scenes, Project/Assets, Project/Render, Project/Comp",
          },
        ],
      },
    ],

    technicalNotes: {
      title: "तांत्रिक सूचना / Technical Notes",
      notes: [
        "सर्व सिम्युलेशन 24 fps वर प्री-कॅश करा / Cache all simulations at 24 fps before final render",
        "मोशन ब्लर आणि DOF साठी अधिक सॅम्पल्स वापरा / Use higher samples for motion blur and DOF",
        "कलर ग्रेडिंग DaVinci Resolve किंवा Nuke मध्ये करा / Perform color grading in DaVinci Resolve or Nuke",
        "फायनल कंपोझिट साठी 32-bit फ्लोट वापरा / Work in 32-bit float for final compositing",
        "रेंडर टाइम कमी करण्यासाठी denoiser वापरा / Use denoiser to reduce render times",
      ],
    },

    softwareRecommendations: [
      "3D: Blender, Maya, Houdini, Cinema 4D",
      "Compositing: Nuke, After Effects, Fusion",
      "Color: DaVinci Resolve",
      "Rendering: Cycles, Arnold, Redshift, Octane",
      "Simulation: Houdini (FX), RealFlow, PhoenixFD",
    ],
  };
}

function generateSceneDescription(input: string, isForest: boolean, isCity: boolean, isSpace: boolean, isUnderwater: boolean): string {
  let desc = "Cinematic scene featuring ";

  if (isForest) desc += "natural forest environment with organic elements";
  else if (isCity) desc += "urban cityscape with architectural structures";
  else if (isSpace) desc += "cosmic space setting with celestial bodies";
  else if (isUnderwater) desc += "underwater environment with aquatic atmosphere";
  else desc += "custom environment based on description";

  return desc + ". " + input.substring(0, 150) + (input.length > 150 ? "..." : "");
}

function determineMood(input: string): string {
  if (/dark|horror|scary/i.test(input)) return "Dark, tense, mysterious";
  if (/magic|mystical|fantasy/i.test(input)) return "Mystical, ethereal, enchanting";
  if (/action|fight|battle/i.test(input)) return "Dynamic, intense, powerful";
  if (/peaceful|calm|serene/i.test(input)) return "Peaceful, contemplative, serene";
  return "Cinematic, dramatic, atmospheric";
}

function determineEnvironment(isForest: boolean, isCity: boolean, isSpace: boolean, isUnderwater: boolean): string {
  if (isForest) return "Forest/Nature - organic assets, foliage, terrain";
  if (isCity) return "Urban/City - buildings, streets, architecture";
  if (isSpace) return "Space/Cosmic - nebulas, planets, starfield";
  if (isUnderwater) return "Underwater - caustics, marine life, volumetrics";
  return "Custom environment - mixed assets";
}

function generateBackgroundElements(isForest: boolean, isCity: boolean, isSpace: boolean, isUnderwater: boolean): string {
  if (isForest) return "Tree models, rocks, ground vegetation, atmospheric depth";
  if (isCity) return "Building facades, street props, atmospheric haze";
  if (isSpace) return "Procedural starfield, nebula volumes, planet spheres";
  if (isUnderwater) return "Volumetric water, caustic patterns, floating particles";
  return "Contextual background elements based on scene";
}

function generateParticleSimulation(hasFire: boolean, hasSmoke: boolean, hasMagic: boolean, hasRain: boolean, hasParticles: boolean) {
  const items = [];

  if (hasFire) {
    items.push(
      {
        label: "Fire Simulation",
        labelMr: "फायर सिम्युलेशन",
        value: "Emitter: Domain smoke/fire, Resolution: 256, Fuel: 1.0, Flame speed: 1.5",
      },
      {
        label: "Fire Settings",
        labelMr: "फायर सेटिंग्ज",
        value: "Temperature: 2.0, Vorticity: 0.5, Buoyancy: 1.0, blackbody emission",
      }
    );
  }

  if (hasSmoke || hasMagic) {
    items.push(
      {
        label: "Smoke/Fog Simulation",
        labelMr: "स्मोक/फॉग सिम्युलेशन",
        value: "Resolution divisions: 128-256, Turbulence: 0.3-0.7",
      },
      {
        label: "Smoke Behavior",
        labelMr: "स्मोक बिहेवियर",
        value: "Dissipation: 0.05, Density: 0.5-2.0, velocity factor: 0.8",
      }
    );
  }

  if (hasMagic) {
    items.push(
      {
        label: "Magic Particle System",
        labelMr: "मॅजिक पार्टिकल सिस्टीम",
        value: "Particle count: 5000-10000, Emission: Continuous with noise modifier",
      },
      {
        label: "Particle Properties",
        labelMr: "पार्टिकल प्रॉपर्टीज",
        value: "Size: 0.01-0.05m, Lifetime: 3-5s, Glow emission: 2.0-5.0",
      },
      {
        label: "Force Fields",
        labelMr: "फोर्स फील्ड्स",
        value: "Turbulence: 0.5, Gravity: -0.2 (float upward), Wind: subtle variation",
      }
    );
  }

  if (hasRain) {
    items.push(
      {
        label: "Rain Particle System",
        labelMr: "पाऊस पार्टिकल सिस्टीम",
        value: "Particle count: 10000-20000, Streak motion blur, gravity: -9.8",
      },
      {
        label: "Rain Splashes",
        labelMr: "पाऊस स्प्लॅश",
        value: "Secondary system for ground impacts with radial burst",
      }
    );
  }

  if (hasParticles || items.length === 0) {
    items.push(
      {
        label: "Ambient Particles",
        labelMr: "अॅम्बियंट पार्टिकल्स",
        value: "Dust motes: 2000-5000 particles, slow drift motion",
      },
      {
        label: "Particle Lighting",
        labelMr: "पार्टिकल लाइटिंग",
        value: hasMagic ? "Self-illuminated with bloom" : "Receive environmental lighting only",
      }
    );
  }

  return items;
}

function generateLighting(isTwilight: boolean, isNight: boolean, isDaytime: boolean, hasMagic: boolean) {
  const items = [
    {
      label: "HDRI Environment",
      labelMr: "HDRI एन्व्हायर्नमेंट",
      value: isTwilight ? "Twilight HDRI - blue/orange gradient, 0.3-0.5 strength" :
             isNight ? "Night sky HDRI with stars, 0.1-0.2 strength" :
             "Daytime HDRI - soft clouds, 0.8-1.0 strength",
    },
    {
      label: "Key Light",
      labelMr: "की लाइट",
      value: isTwilight ? "Sun at 15° angle, warm orange (2800K), intensity: 5.0" :
             isNight ? "Moonlight from 60° angle, cool blue (7000K), intensity: 2.0" :
             "Sun at 45°, daylight white (5500K), intensity: 8.0",
    },
    {
      label: "Fill Light",
      labelMr: "फिल लाइट",
      value: "Soft area light, 50% key intensity, opposite angle for shadow fill",
    },
    {
      label: "Rim Light",
      labelMr: "रिम लाइट",
      value: "Backlight to separate subject, 70% key intensity, slightly colored",
    },
  ];

  if (hasMagic) {
    items.push(
      {
        label: "Practical Lights",
        labelMr: "प्रॅक्टिकल लाइट्स",
        value: "Magical glow sources: Point lights, emission: 3.0-8.0, colored (purple/blue/green)",
      },
      {
        label: "Volumetric Lighting",
        labelMr: "व्हॉल्यूमेट्रिक लाइटिंग",
        value: "Light rays through fog/particles, god rays enabled, scatter: 0.8",
      }
    );
  }

  items.push(
    {
      label: "Shadow Settings",
      labelMr: "शॅडो सेटिंग्ज",
      value: "Ray-traced shadows, soft shadow radius: 0.5-2.0, samples: 16",
    },
    {
      label: "Global Illumination",
      labelMr: "ग्लोबल इल्युमिनेशन",
      value: "Enabled, bounces: 4-8, indirect clamp: 3.0",
    }
  );

  return items;
}

function generateCompositing(isTwilight: boolean, isNight: boolean, isDaytime: boolean, hasMagic: boolean) {
  const items = [
    {
      label: "Compositing Layers",
      labelMr: "कंपोझिटिंग लेयर्स",
      value: "Beauty pass, shadow pass, AO pass, reflection, emission (if applicable)",
    },
    {
      label: "Blending Modes",
      labelMr: "ब्लेंडिंग मोड्स",
      value: "Multiply for shadows, Add for lights/glow, Screen for atmospheric",
    },
    {
      label: "Color Grading",
      labelMr: "कलर ग्रेडिंग",
      value: isTwilight ? "Warm shadows (orange), cool highlights (blue), cinematic contrast" :
             isNight ? "Cool color palette, crushed blacks, elevated blue tones" :
             "Balanced exposure, natural saturation, slight contrast curve",
    },
    {
      label: "Color Temperature",
      labelMr: "कलर टेम्परेचर",
      value: isTwilight ? "2800K-4000K (warm)" : isNight ? "6500K-8000K (cool)" : "5000K-5500K (neutral)",
    },
    {
      label: "Tone Mapping",
      labelMr: "टोन मॅपिंग",
      value: "Filmic tone curve, preserve highlights, gentle roll-off",
    },
    {
      label: "Effects & Grading",
      labelMr: "इफेक्ट्स आणि ग्रेडिंग",
      value: "Bloom/glow on bright areas, chromatic aberration: subtle, vignette: 0.2-0.4",
    },
  ];

  if (hasMagic) {
    items.push({
      label: "Glow Effects",
      labelMr: "ग्लो इफेक्ट्स",
      value: "Bloom intensity: 0.5-1.0, threshold: 0.8, radius: 5-10 pixels",
    });
  }

  items.push(
    {
      label: "Film Grain",
      labelMr: "फिल्म ग्रेन",
      value: "Subtle grain overlay: 0.05-0.1 intensity for cinematic feel",
    },
    {
      label: "Sharpening",
      labelMr: "शार्पनिंग",
      value: "Unsharp mask: radius 1.0, amount 0.3 (avoid over-sharpening)",
    }
  );

  return items;
}
