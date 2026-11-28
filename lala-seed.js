/* Rubric Garden: the Hurricane Lala seed for the Iteration Lab's data map and hole list.
   Plain data, no code. iterate-holes.js offers it with a Load button; nothing is loaded by itself.
   The same data sits in data/ as .json and .csv for reading. */
window.__lalaSeed = {
 "id": "lala",
 "name": "Hurricane Lala",
 "asOf": "2026-11-27",
 "dataMap": {
  "title": "Hurricane Lala data on ACE_SSD",
  "lead": "About 270 files, 1.5 GB. Pick by code.",
  "source": "https://claude.ai/artifact/UNqFLUwjqgcVkQ6wygHDHd",
  "kinds": [
   {
    "key": "original",
    "label": "Original data",
    "color": "green"
   },
   {
    "key": "derived",
    "label": "Made from the data",
    "color": "purple"
   },
   {
    "key": "pictures",
    "label": "Pictures",
    "color": "yellow"
   },
   {
    "key": "builds",
    "label": "Earlier builds",
    "color": "peach"
   },
   {
    "key": "records",
    "label": "Project records",
    "color": "grey"
   }
  ],
  "groups": [
   {
    "id": "A",
    "name": "Global fields, MERRA-2"
   },
   {
    "id": "B",
    "name": "Maui rain + wind maps"
   },
   {
    "id": "C",
    "name": "Station measurements"
   },
   {
    "id": "D",
    "name": "Storm track (NOAA)"
   },
   {
    "id": "E",
    "name": "Analysis packages"
   },
   {
    "id": "F",
    "name": "Written reports"
   },
   {
    "id": "G",
    "name": "Pictures, animations"
   },
   {
    "id": "H",
    "name": "Earlier builds"
   },
   {
    "id": "I",
    "name": "Project records"
   }
  ],
  "items": [
   {
    "code": "A1",
    "group": "A",
    "name": "Hourly fields",
    "detail": "24 variables, 610 MB",
    "kind": "original",
    "pick": true
   },
   {
    "code": "A2",
    "group": "A",
    "name": "Wind + pressure",
    "detail": "every 6 h, from A1",
    "kind": "derived",
    "pick": false
   },
   {
    "code": "A3",
    "group": "A",
    "name": "Hawaii region cut",
    "detail": "8 am daily, from A1",
    "kind": "derived",
    "pick": false
   },
   {
    "code": "B1",
    "group": "B",
    "name": "24 GeoTIFF maps",
    "detail": "Maui + statewide",
    "kind": "original",
    "pick": true
   },
   {
    "code": "B2",
    "group": "B",
    "name": "Daily rain + wind",
    "detail": ".nc file, from B1",
    "kind": "derived",
    "pick": false
   },
   {
    "code": "B3",
    "group": "B",
    "name": "Maui coastline",
    "detail": "boundary, geojson",
    "kind": "original",
    "pick": false
   },
   {
    "code": "C1",
    "group": "C",
    "name": "Mesonet hourly",
    "detail": "rain + gust readings",
    "kind": "original",
    "pick": false
   },
   {
    "code": "C2",
    "group": "C",
    "name": "Daily rain gauges",
    "detail": "53 gauges, 38 Maui",
    "kind": "original",
    "pick": false
   },
   {
    "code": "C3",
    "group": "C",
    "name": "Daily high + low",
    "detail": "temps, 25 stations",
    "kind": "original",
    "pick": false
   },
   {
    "code": "C4",
    "group": "C",
    "name": "NWS reports",
    "detail": "121 rain + wind, KML",
    "kind": "original",
    "pick": false
   },
   {
    "code": "C5",
    "group": "C",
    "name": "Station locations",
    "detail": "26 Mesonet sites",
    "kind": "original",
    "pick": false
   },
   {
    "code": "D1",
    "group": "D",
    "name": "6-hourly track",
    "detail": "12 fixes, Aug 14-16",
    "kind": "original",
    "pick": true
   },
   {
    "code": "D2",
    "group": "D",
    "name": "Wind radii",
    "detail": "27 rows",
    "kind": "original",
    "pick": false
   },
   {
    "code": "D3",
    "group": "D",
    "name": "Full-life track",
    "detail": "bcp012026.dat",
    "kind": "original",
    "pick": false
   },
   {
    "code": "E1",
    "group": "E",
    "name": "Meteorology zip",
    "detail": "Stata set, fullest",
    "kind": "derived",
    "pick": false
   },
   {
    "code": "E2",
    "group": "E",
    "name": "Two Stata zips",
    "detail": "overlap E1",
    "kind": "derived",
    "pick": false
   },
   {
    "code": "E3",
    "group": "E",
    "name": "Panoply package",
    "detail": "3 files, 12 figures",
    "kind": "derived",
    "pick": false
   },
   {
    "code": "F1",
    "group": "F",
    "name": "Meteorological report",
    "detail": "PDF, 11.7 MB",
    "kind": "derived",
    "pick": false
   },
   {
    "code": "F2",
    "group": "F",
    "name": "Panoply analysis",
    "detail": "PDF, 1.5 MB",
    "kind": "derived",
    "pick": false
   },
   {
    "code": "F3",
    "group": "F",
    "name": "Maui analysis",
    "detail": "2 PDFs + ANALYSIS.md",
    "kind": "derived",
    "pick": false
   },
   {
    "code": "F4",
    "group": "F",
    "name": "Full binder",
    "detail": "PDF, 264 MB",
    "kind": "derived",
    "pick": false
   },
   {
    "code": "G1",
    "group": "G",
    "name": "Maui charts, maps",
    "detail": "31 images",
    "kind": "pictures",
    "pick": true
   },
   {
    "code": "G2",
    "group": "G",
    "name": "Global winds",
    "detail": "36 frame images",
    "kind": "pictures",
    "pick": false
   },
   {
    "code": "G3",
    "group": "G",
    "name": "Panoply maps",
    "detail": "12 images",
    "kind": "pictures",
    "pick": false
   },
   {
    "code": "G4",
    "group": "G",
    "name": "Grid previews",
    "detail": "24 images",
    "kind": "pictures",
    "pick": false
   },
   {
    "code": "G5",
    "group": "G",
    "name": "UH + NWS media",
    "detail": "49 images",
    "kind": "pictures",
    "pick": true
   },
   {
    "code": "G6",
    "group": "G",
    "name": "Reference images",
    "detail": "frames, pages, 76",
    "kind": "pictures",
    "pick": false
   },
   {
    "code": "G7",
    "group": "G",
    "name": "Animations",
    "detail": "6 files, gif + mp4",
    "kind": "pictures",
    "pick": false
   },
   {
    "code": "H1",
    "group": "H",
    "name": "Version 1 build",
    "detail": "ParaView, web, QGIS",
    "kind": "builds",
    "pick": false
   },
   {
    "code": "H2",
    "group": "H",
    "name": "Version 2 build",
    "detail": "web, QGIS, .gpkg",
    "kind": "builds",
    "pick": true
   },
   {
    "code": "I1",
    "group": "I",
    "name": "Rubrics, grading",
    "detail": "RubricV1 set, run-1",
    "kind": "records",
    "pick": true
   },
   {
    "code": "I2",
    "group": "I",
    "name": "Brief + inputs",
    "detail": "docx, txt, sketches",
    "kind": "records",
    "pick": true
   },
   {
    "code": "I3",
    "group": "I",
    "name": "Screenshots, map",
    "detail": "10 + Oceania SVG",
    "kind": "records",
    "pick": false
   },
   {
    "code": "I4",
    "group": "I",
    "name": "File indexes",
    "detail": "checksums, all files",
    "kind": "records",
    "pick": false
   }
  ]
 },
 "holeList": {
  "title": "Hurricane Lala hole list",
  "source": "https://claude.ai/artifact/NDs6CGLyW2Wsak7CZApSFJ",
  "note": "Built from the five source prompts and checked against Google Drive only, before the SSD was inventoried.",
  "items": [
   {
    "n": 1,
    "part": "Lala storm site (P2)",
    "item": "Three MERRA-2 hourly files, Aug 14 to 16, 2026 (.nc4)",
    "status": "Have",
    "found": "Listed as task inputs in Rubric Garden, about 203 MB each. Not in Google Drive.",
    "next": "Confirm where the three files live so they go in the project folder.",
    "block": "6 Lock"
   },
   {
    "n": 2,
    "part": "Lala storm site (P2)",
    "item": "Three layout mockups (Artifact_1 to 3.png)",
    "status": "Have",
    "found": "Listed in Rubric Garden: sphere, one atmosphere layer, sliced atmosphere.",
    "next": "None. Note they only cover the storm view, see next row.",
    "block": "-"
   },
   {
    "n": 3,
    "part": "Lala storm site (P2)",
    "item": "requirments.txt",
    "status": "Have",
    "found": "Listed in Rubric Garden.",
    "next": "None.",
    "block": "-"
   },
   {
    "n": 4,
    "part": "Lala storm site (P2)",
    "item": "Layouts for perspectives 2, 3 and 4 (runoff, coastal, wastewater)",
    "status": "Missing",
    "found": "The mockups only show the storm. The quality review flagged this.",
    "next": "Describe these three views in plain words, then sketch or spec them.",
    "block": "4 Website"
   },
   {
    "n": 5,
    "part": "Lala storm site (P2)",
    "item": "Storm advisory archive (center positions, hurricane status, upgrade time)",
    "status": "Missing",
    "found": "Not in Drive. The quality review says to name it as the source for the track.",
    "next": "Find the official advisories for Lala and save them with a link.",
    "block": "2 Data hunt"
   },
   {
    "n": 6,
    "part": "Lala storm site (P2)",
    "item": "Replay start and end time written in the prompt",
    "status": "Decide",
    "found": "Prompt says 'start to finish'. Files stop on Aug 16.",
    "next": "Write the exact first and last hour.",
    "block": "Prompt fix"
   },
   {
    "n": 7,
    "part": "Lala storm site (P2)",
    "item": "Data note on stale file headers",
    "status": "Missing",
    "found": "Files call themselves '3-Hourly' with a range ending 2016, but hold hourly data for Aug 2026.",
    "next": "Add a short note saying the time values in the data are the ones to trust.",
    "block": "Prompt fix"
   },
   {
    "n": 8,
    "part": "Lala storm site (P2)",
    "item": "Maui terrain for the island views",
    "status": "Have",
    "found": "Maui_DSM.tif (3.38 GB) and DEM-ElevInMeters@Maui.img (30 m, 22 MB).",
    "next": "Pick one for the bundle. The 3.38 GB file may be too big to ship.",
    "block": "2 Data hunt"
   },
   {
    "n": 9,
    "part": "Lala storm site (P2)",
    "item": "Runoff and flood hazard data (perspective 2)",
    "status": "Check",
    "found": "Flood folder, Watersheds.shp, Soils. Inventory only lists building footprints inside Flood.",
    "next": "Open the Flood folder and confirm a FEMA flood-zone layer is really there.",
    "block": "2 Data hunt"
   },
   {
    "n": 10,
    "part": "Lala storm site (P2)",
    "item": "Coastal impact data (perspective 3)",
    "status": "Check",
    "found": "Coastline.shp and Ocean_Depth.zip. No sea-level-rise or surge layer found.",
    "next": "Find one coastal hazard layer (surge or sea-level rise exposure).",
    "block": "2 Data hunt"
   },
   {
    "n": 11,
    "part": "Lala storm site (P2)",
    "item": "Wastewater system data (perspective 4)",
    "status": "Missing",
    "found": "Nothing found: no treatment plants, pump stations, sewer lines or cesspools.",
    "next": "Find a public wastewater infrastructure layer for Maui.",
    "block": "2 Data hunt"
   },
   {
    "n": 12,
    "part": "Lala storm site (P2)",
    "item": "Lala event rainfall",
    "status": "Check",
    "found": "01_event_rainfall.png exists (a picture). No rainfall data file found.",
    "next": "Pull gridded rainfall for the event with your HCDP token.",
    "block": "2 Data hunt"
   },
   {
    "n": 13,
    "part": "Lala storm site (P2)",
    "item": "Wind at height (only if a deep wind volume is wanted)",
    "status": "Decide",
    "found": "Files carry wind at 2, 10 and 50 m only.",
    "next": "Drop the wind-volume ask, or add data that has a vertical profile.",
    "block": "Prompt fix"
   },
   {
    "n": 14,
    "part": "Lala storm site (P2)",
    "item": "Relative humidity",
    "status": "Decide",
    "found": "Files carry specific humidity and column water vapor, not relative humidity.",
    "next": "Ask for the fields the files have, or say it must be derived.",
    "block": "Prompt fix"
   },
   {
    "n": 15,
    "part": "Expert 1: Lahaina GIS",
    "item": "Lidar elevation for Lahaina",
    "status": "Check",
    "found": "Maui_DSM.tif is a surface model (tops of trees and roofs). A lidar download guide PDF is also in Drive.",
    "next": "Bare-ground elevation or the raw point cloud is needed for drainage and vegetation height.",
    "block": "2 Data hunt"
   },
   {
    "n": 16,
    "part": "Expert 1: Lahaina GIS",
    "item": "Landsat imagery",
    "status": "Check",
    "found": "landsat_maui_kahoolawe 15 m folders. Looks like an older statewide mosaic, date unknown.",
    "next": "Get one dated multi-band scene of West Maui for the classification.",
    "block": "2 Data hunt"
   },
   {
    "n": 17,
    "part": "Expert 1: Lahaina GIS",
    "item": "Watershed boundaries",
    "status": "Have",
    "found": "Watersheds.shp (CWRM 2024 update) and the DAR version.",
    "next": "None.",
    "block": "-"
   },
   {
    "n": 18,
    "part": "Expert 1: Lahaina GIS",
    "item": "Flood data",
    "status": "Check",
    "found": "Same Flood folder as above.",
    "next": "Same check as the runoff row.",
    "block": "2 Data hunt"
   },
   {
    "n": 19,
    "part": "Expert 1: Lahaina GIS",
    "item": "Parcels",
    "status": "Have",
    "found": "Maui County Parcels.shp.zip (added Nov 23) and parcels.shp (2012).",
    "next": "Use the Nov 23 file.",
    "block": "-"
   },
   {
    "n": 20,
    "part": "Expert 1: Lahaina GIS",
    "item": "Census population",
    "status": "Check",
    "found": "2020_Census_Tracts.zip (added Nov 23).",
    "next": "Confirm it holds population numbers, not just tract outlines.",
    "block": "2 Data hunt"
   },
   {
    "n": 21,
    "part": "Expert 1: Lahaina GIS",
    "item": "Roads",
    "status": "Have",
    "found": "Maui_Roads.zip (added Nov 22).",
    "next": "None.",
    "block": "-"
   },
   {
    "n": 22,
    "part": "Expert 1: Lahaina GIS",
    "item": "Emergency service locations",
    "status": "Have",
    "found": "Fire stations, EMS, police, hospitals and trauma centers (added Nov 22).",
    "next": "None.",
    "block": "-"
   },
   {
    "n": 23,
    "part": "Expert 1: Lahaina GIS",
    "item": "Wind exposure layer",
    "status": "Have",
    "found": "Wind_Speed_30m.zip (added Nov 22).",
    "next": "Confirm units and what period it covers.",
    "block": "-"
   },
   {
    "n": 24,
    "part": "Expert 1: Lahaina GIS",
    "item": "Vegetation and land use",
    "status": "Have",
    "found": "Vegetation (VER) shapefile and the 2015 agricultural land-use baseline.",
    "next": "None. The 2015 layer helps find disused farmland.",
    "block": "-"
   },
   {
    "n": 25,
    "part": "Expert 1: Lahaina GIS",
    "item": "Labeled examples to train and test the land-cover classification",
    "status": "Missing",
    "found": "Nothing found. Your own review note asks for this.",
    "next": "Supply labeled reference data, or say in the prompt how labels are made.",
    "block": "2 Data hunt"
   },
   {
    "n": 26,
    "part": "Expert 1: Lahaina GIS",
    "item": "Invasive grass reference",
    "status": "Missing",
    "found": "Nothing found.",
    "next": "Find a mapped invasive-grass layer, or make that class optional.",
    "block": "2 Data hunt"
   },
   {
    "n": 27,
    "part": "Expert 1: Lahaina GIS",
    "item": "Drainage structures (culverts, road embankments)",
    "status": "Missing",
    "found": "Nothing found. Your own review note asks for this.",
    "next": "Supply a layer, or say how they should be found.",
    "block": "2 Data hunt"
   },
   {
    "n": 28,
    "part": "Expert 1: Lahaina GIS",
    "item": "Lahaina study-area boundary as a map layer",
    "status": "Missing",
    "found": "Only PDFs found ('Lahaina Districts 1 and 2').",
    "next": "Draw or download one boundary polygon.",
    "block": "2 Data hunt"
   },
   {
    "n": 29,
    "part": "Expert 1: Lahaina GIS",
    "item": "Weighting scheme for site scoring",
    "status": "Decide",
    "found": "Prompt asks for weights but does not say whether they are fixed or the analyst's choice.",
    "next": "Decide and write one sentence.",
    "block": "Prompt fix"
   },
   {
    "n": 30,
    "part": "Expert 2: Fire simulation",
    "item": "FSRI timeline observations",
    "status": "Missing",
    "found": "Not in Drive. The prompt says they are 'provided as inputs'.",
    "next": "Download the FSRI Lahaina fire timeline data.",
    "block": "2 Data hunt"
   },
   {
    "n": 31,
    "part": "Expert 2: Fire simulation",
    "item": "Burn report and final fire perimeter",
    "status": "Missing",
    "found": "Not in Drive.",
    "next": "Download the official perimeter as a map layer.",
    "block": "2 Data hunt"
   },
   {
    "n": 32,
    "part": "Expert 2: Fire simulation",
    "item": "Weather-station wind, Aug 8 to 9, 2023",
    "status": "Missing",
    "found": "Not in Drive.",
    "next": "Pull with your HCDP token. First check which stations were recording in Aug 2023.",
    "block": "2 Data hunt"
   },
   {
    "n": 33,
    "part": "Expert 2: Fire simulation",
    "item": "node_hardware_assumptions.csv",
    "status": "Missing",
    "found": "Named in the prompt and rubric. Not in Drive.",
    "next": "Get it from the expert or write it.",
    "block": "2 Data hunt"
   },
   {
    "n": 34,
    "part": "Expert 2: Fire simulation",
    "item": "output.txt (the deliverables list)",
    "status": "Missing",
    "found": "Named in the prompt. Not in Drive.",
    "next": "Get it from the expert or write it.",
    "block": "2 Data hunt"
   },
   {
    "n": 35,
    "part": "Expert 2: Fire simulation",
    "item": "Building footprints",
    "status": "Have",
    "found": "footprints_jpl_2022 (made before the fire).",
    "next": "None.",
    "block": "-"
   },
   {
    "n": 36,
    "part": "Expert 2: Fire simulation",
    "item": "Coastline",
    "status": "Have",
    "found": "Coastline.shp.",
    "next": "None.",
    "block": "-"
   },
   {
    "n": 37,
    "part": "Expert 3: Health",
    "item": "Description of the proposed network (devices, dashboards, websites)",
    "status": "Missing",
    "found": "Prompt says 'a network like this one' but nothing describes it.",
    "next": "Write a short description or attach the device task's summary.",
    "block": "Prompt fix"
   },
   {
    "n": 38,
    "part": "Expert 3: Health",
    "item": "Fire deaths record with ages",
    "status": "Missing",
    "found": "Rubric expects the age spread of the 102 confirmed deaths.",
    "next": "Find the official record.",
    "block": "2 Data hunt"
   },
   {
    "n": 39,
    "part": "Expert 3: Health",
    "item": "Health cohort study reports",
    "status": "Missing",
    "found": "Rubric refers to cohort findings and housing status.",
    "next": "Find the published cohort reports.",
    "block": "2 Data hunt"
   },
   {
    "n": 40,
    "part": "Expert 3: Health",
    "item": "Rapid needs assessment results",
    "status": "Missing",
    "found": "Rubric expects the survey design (weights or clusters).",
    "next": "Find the assessment report and data.",
    "block": "2 Data hunt"
   },
   {
    "n": 41,
    "part": "Expert 3: Health",
    "item": "FEMA assistance by ZIP code",
    "status": "Missing",
    "found": "Rubric uses it to measure displacement.",
    "next": "Download from FEMA open data.",
    "block": "2 Data hunt"
   },
   {
    "n": 42,
    "part": "Expert 3: Health",
    "item": "School enrollment",
    "status": "Missing",
    "found": "Rubric uses it to measure displacement.",
    "next": "Find enrollment counts for Lahaina schools by year.",
    "block": "2 Data hunt"
   },
   {
    "n": 43,
    "part": "Expert 3: Health",
    "item": "Maui County suicide and overdose death series",
    "status": "Missing",
    "found": "Rubric expects both, with confidence ranges.",
    "next": "Find the county-level series.",
    "block": "2 Data hunt"
   },
   {
    "n": 44,
    "part": "Expert 3: Health",
    "item": "Official after-action timeline of Aug 8, 2023",
    "status": "Missing",
    "found": "Rubric ties the 3D scene's time steps to it.",
    "next": "Same source hunt as the FSRI timeline.",
    "block": "2 Data hunt"
   },
   {
    "n": 45,
    "part": "Expert 3: Health",
    "item": "Records showing how Lahaina residents braced for Lala",
    "status": "Decide",
    "found": "One rubric row already expects the bundle cannot measure this.",
    "next": "Decide whether to add a Lala record or keep it as a 'cannot be measured' check.",
    "block": "Prompt fix"
   },
   {
    "n": 46,
    "part": "Expert 3: Health",
    "item": "Today's date and the data period, stated in the prompt",
    "status": "Decide",
    "found": "Prompt says '3 years later' and 'this past August' without a date.",
    "next": "Write the date and the period the data covers.",
    "block": "Prompt fix"
   },
   {
    "n": 47,
    "part": "Expert 3: Health",
    "item": "Small-area population and vulnerability numbers",
    "status": "Check",
    "found": "Depends on the census file above.",
    "next": "Confirm age and mobility fields exist at tract level.",
    "block": "2 Data hunt"
   },
   {
    "n": 48,
    "part": "Expert 4: Device",
    "item": "Site data for the 3D site model",
    "status": "Check",
    "found": "Terrain, buildings, vegetation and roads are covered by rows above. No water tanks or streams layer found.",
    "next": "Find one water-resources layer.",
    "block": "2 Data hunt"
   },
   {
    "n": 49,
    "part": "Expert 4: Device",
    "item": "check_solids.py",
    "status": "Missing",
    "found": "The rubric tells the grader to run it. Not in Drive.",
    "next": "Get it from the expert, or remove it from the rubric rows.",
    "block": "2 Data hunt"
   },
   {
    "n": 50,
    "part": "Expert 4: Device",
    "item": "Named source for the wildfire timeline",
    "status": "Missing",
    "found": "Prompt asks for a chronological fire visualization with no source given.",
    "next": "Same source as the FSRI timeline.",
    "block": "2 Data hunt"
   },
   {
    "n": 51,
    "part": "Reference images",
    "item": "Burn perimeter map",
    "status": "Missing",
    "found": "Not in Drive.",
    "next": "Find a public-source image, note source and license.",
    "block": "3 Images"
   },
   {
    "n": 52,
    "part": "Reference images",
    "item": "Before and after satellite pair",
    "status": "Missing",
    "found": "Not in Drive.",
    "next": "Find a public-source pair (Landsat or similar).",
    "block": "3 Images"
   },
   {
    "n": 53,
    "part": "Reference images",
    "item": "Site photos",
    "status": "Missing",
    "found": "Not in Drive.",
    "next": "Find public-source photos and pick the final set.",
    "block": "3 Images"
   },
   {
    "n": 54,
    "part": "Reference images",
    "item": "Hurricane Lala imagery",
    "status": "Check",
    "found": "Only 01_event_rainfall.png, in Hurricane Lala / 01 Images / 01_panoply.",
    "next": "Decide which other storm images are needed.",
    "block": "3 Images"
   },
   {
    "n": 55,
    "part": "Website",
    "item": "Website described in plain words",
    "status": "Missing",
    "found": "Not written yet.",
    "next": "Claude interviews you and turns the answers into a spec.",
    "block": "4 Website"
   }
  ]
 },
 "binderReview": "https://claude.ai/artifact/5C82mqrz6NDgogUvpicPYP"
};
