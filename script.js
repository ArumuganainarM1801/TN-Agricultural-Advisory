<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AgriForecast - Weather & Crop Insights</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <style>
        :root {
            --primary-green: #2e7d32;
            --light-green: #4caf50;
            --dark-green: #1b5e20;
            --primary-blue: #2196f3;
            --light-blue: #bbdefb;
            --white: #ffffff;
            --light-gray: #f5f5f5;
            --dark-gray: #424242;
            --card-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        body {
            background: linear-gradient(135deg, #e8f5e9, #bbdefb);
            color: #333;
            line-height: 1.6;
            min-height: 100vh;
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
        }

        /* Header Styles */
        header {
            background: linear-gradient(90deg, var(--primary-blue), var(--primary-green));
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: var(--card-shadow);
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 25px;
        }

        .logo {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .logo i {
            font-size: 28px;
        }

        .logo h1 {
            font-size: 24px;
            font-weight: 600;
        }

        .translator {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .translator select {
            padding: 8px 12px;
            border-radius: 5px;
            border: none;
            background: var(--white);
            color: var(--dark-gray);
        }

        .translator button {
            padding: 8px 15px;
            border-radius: 5px;
            border: none;
            background: rgba(255, 255, 255, 0.2);
            color: white;
            cursor: pointer;
            transition: background 0.3s;
        }

        .translator button:hover {
            background: rgba(255, 255, 255, 0.3);
        }

        /* Search Section */
        .search-section {
            background: var(--white);
            padding: 20px;
            border-radius: 10px;
            box-shadow: var(--card-shadow);
            margin-bottom: 25px;
            text-align: center;
        }

        .search-section h2 {
            color: var(--primary-green);
            margin-bottom: 15px;
        }

        .search-container {
            display: flex;
            gap: 10px;
            justify-content: center;
            flex-wrap: wrap;
        }

        .search-container input {
            padding: 12px 15px;
            border: 1px solid #ddd;
            border-radius: 5px;
            width: 300px;
            max-width: 100%;
            font-size: 16px;
        }

        .search-container button {
            padding: 12px 20px;
            background: var(--primary-green);
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-size: 16px;
            transition: background 0.3s;
        }

        .search-container button:hover {
            background: var(--dark-green);
        }

        /* Main Content */
        .main-content {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 25px;
        }

        @media (max-width: 768px) {
            .main-content {
                grid-template-columns: 1fr;
            }
        }

        /* Card Styles */
        .card {
            background: var(--white);
            border-radius: 10px;
            box-shadow: var(--card-shadow);
            padding: 20px;
            margin-bottom: 25px;
        }

        .card h3 {
            color: var(--primary-green);
            margin-bottom: 15px;
            padding-bottom: 10px;
            border-bottom: 2px solid var(--light-blue);
        }

        /* Weather Card */
        .weather-card {
            border-left: 5px solid var(--primary-blue);
        }

        .weather-info {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 15px;
        }

        .weather-item {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 10px;
        }

        .weather-item i {
            color: var(--primary-blue);
            font-size: 20px;
            width: 30px;
        }

        /* Chart Card */
        .chart-card {
            grid-column: 1 / -1;
        }

        /* Crops Card */
        .crops-card {
            border-left: 5px solid var(--light-green);
        }

        .crop-item {
            background: var(--light-gray);
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 15px;
        }

        .crop-item h4 {
            color: var(--dark-green);
            margin-bottom: 8px;
        }

        .crop-details {
            margin-top: 10px;
        }

        .crop-details p {
            margin-bottom: 5px;
        }

        /* Diseases Card */
        .diseases-card {
            border-left: 5px solid #ff9800;
        }

        .disease-item {
            background: #fff3e0;
            padding: 15px;
            border-radius: 8px;
            margin-bottom: 15px;
        }

        .disease-item h4 {
            color: #e65100;
            margin-bottom: 8px;
        }

        /* Footer */
        footer {
            text-align: center;
            padding: 20px;
            margin-top: 30px;
            color: var(--dark-gray);
            font-size: 14px;
        }

        /* Loading and Error States */
        .loading {
            text-align: center;
            padding: 20px;
            color: var(--primary-blue);
        }

        .error {
            text-align: center;
            padding: 20px;
            color: #f44336;
            background: #ffebee;
            border-radius: 8px;
            margin: 15px 0;
        }

        .hidden {
            display: none;
        }
    </style>
</head>

<body>
    <div class="container">
        <header>
            <div class="logo">
                <i class="fas fa-seedling"></i>
                <h1>AgriForecast</h1>
            </div>
            <div class="translator">
                <select id="language">
                    <option value="en">English</option>
                    <option value="hi">Hindi</option>
                    <option value="ta">Tamil</option>
                </select>
                <button id="translateBtn">Translate</button>
            </div>
        </header>

        <section class="search-section">
            <h2>Get Weather & Crop Insights</h2>
            <div class="search-container">
                <input type="text" id="cityInput" placeholder="Enter your city or district (e.g., Thoothukudi)">
                <button id="searchBtn">Search</button>
            </div>
        </section>

        <div id="loading" class="loading hidden">
            <i class="fas fa-spinner fa-spin"></i> Loading data...
        </div>

        <div id="error" class="error hidden"></div>

        <div id="weatherResult" class="hidden">
            <div class="main-content">
                <div class="card weather-card">
                    <h3>Current Weather</h3>
                    <div class="weather-info">
                        <div class="weather-item">
                            <i class="fas fa-map-marker-alt"></i>
                            <span id="cityName">-</span>
                        </div>
                        <div class="weather-item">
                            <i class="fas fa-thermometer-half"></i>
                            <span id="temperature">-</span>
                        </div>
                        <div class="weather-item">
                            <i class="fas fa-cloud"></i>
                            <span id="description">-</span>
                        </div>
                        <div class="weather-item">
                            <i class="fas fa-tint"></i>
                            <span id="humidity">-</span>
                        </div>
                        <div class="weather-item">
                            <i class="fas fa-wind"></i>
                            <span id="wind">-</span>
                        </div>
                        <div class="weather-item">
                            <i class="fas fa-compass"></i>
                            <span id="pressure">-</span>
                        </div>
                    </div>
                </div>

                <div class="card crops-card">
                    <h3>Recommended Crops</h3>
                    <div id="cropsList">
                        <!-- Crop items will be inserted here -->
                    </div>
                </div>

                <div class="card chart-card">
                    <h3>7-Day Temperature Forecast</h3>
                    <canvas id="tempChart"></canvas>
                </div>

                <div class="card diseases-card">
                    <h3>Possible Diseases & Prevention</h3>
                    <div id="diseasesList">
                        <!-- Disease items will be inserted here -->
                    </div>
                </div>
            </div>
        </div>

        <footer>
            <p>© 2023 AgriForecast | Empowering Farmers with Data-Driven Insights</p>
        </footer>
    </div>

    <script>
        // District data for all 38 districts of Tamil Nadu
        const districtData = {
            "Ariyalur": {

                rainfall: 925,
                crops: {
                    lowTemp: {
                        soil: "Black soil, Alluvial soil",
                        range: "18°C - 25°C",
                        suitable: "Groundnut, Bengal Gram (Channa), Vegetables",
                        why: "Cooler temperatures are ideal for pod formation in groundnut and Bengal Gram.",
                        growth: "Sown in Nov, Harvested in Feb.",
                        fertilizer: "For Groundnut: Gypsum (500 kg/ha) at flowering. For Bengal Gram: Phosphorus (50 kg/ha).",
                        irrigation: "Requires 2-3 light irrigations. Critical stages: flowering and pod formation.",
                        disease: "Groundnut Leaf Spot (Tikka)",
                        symptoms: "Circular brown or black spots on leaves, leading to defoliation.",
                        prevention: "Spray Mancozeb 75% WP (2g/L) or Carbendazim 50% WP (1g/L)."
                    },
                    mediumTemp: {
                        soil: "Black soil, Alluvial soil",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Sugarcane, Black Gram, Green Gram",
                        why: "Alluvial soil is fertile and has good water-holding capacity, perfect for paddy and pulses.",
                        growth: "Sown in Oct, Harvested in Jan.",
                        fertilizer: "For Paddy: NPK in 120:50:50 kg/ha ratio. For Pulses: Phosphorus and Rhizobium bio-fertilizer.",
                        irrigation: "Primarily rain-fed. Provide supplemental irrigation if dry spells exceed 7 days.",
                        disease: "Rice Blast",
                        symptoms: "Diamond-shaped spots with grey centres on leaves, neck rot leading to 'white ear'.",
                        prevention: "Use resistant varieties (e.g., CO 51). Spray Tricyclazole 75% WP at first symptom."
                    },
                    highTemp: {
                        soil: "Black soil, Alluvial soil",
                        range: "32°C - 40°C",
                        suitable: "Cotton, Gingelly (Sesame), Pulses (Horse Gram)",
                        why: "Black soil's high water retention supports crops during intense heat.",
                        growth: "Sown in Apr, Harvested by Jul.",
                        fertilizer: "For Cotton: Higher Potassium for boll development (60:40:40 NPK/ha). For Pulses: Low Nitrogen, focus on Phosphorus.",
                        irrigation: "Drip irrigation is crucial. Cotton requires 5-7 irrigations, pulses require 2-3 light irrigations.",
                        disease: "Cotton Bollworm",
                        symptoms: "Holes in flower buds and bolls, shedding of buds.",
                        prevention: "Use pheromone traps @ 5/acre. Spray Neem Oil (5%) or Emamectin Benzoate."
                    }
                }
            },
            "Chengalpattu": {

                rainfall: 1200,
                crops: {
                    lowTemp: {
                        soil: "Coastal Alluvial, Red Sandy Loam",
                        range: "18°C - 25°C",
                        suitable: "Flowers (Jasmine, Tuberose), Vegetables (Tomato, Brinjal)",
                        why: "Cooler temperatures and less humidity improve flower quality and reduce fungal disease pressure.",
                        growth: "Nov - Mar.",
                        fertilizer: "High Phosphorus for flower initiation (e.g., 120:180:120 NPK kg/ha for Jasmine).",
                        irrigation: "Drip irrigation to keep foliage dry and prevent diseases.",
                        disease: "Tomato Leaf Curl Virus",
                        symptoms: "Upward curling and yellowing of leaves, severe stunting, no fruit set.",
                        prevention: "Use resistant varieties (e.g., CO 3). Control whitefly vectors with Imidacloprid 17.8% SL."
                    },
                    mediumTemp: {
                        soil: "Coastal Alluvial, Red Sandy Loam",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Groundnut",
                        why: "Heavy rainfall meets the high water requirement of Paddy in fertile alluvial plains.",
                        growth: "Samba Paddy: Aug - Jan.",
                        fertilizer: "Split application of Nitrogen for Paddy. Use Zinc Sulphate for deficiency.",
                        irrigation: "Primarily rain-fed. Ensure proper drainage to prevent waterlogging.",
                        disease: "Rice Leaf Folder",
                        symptoms: "Leaves folded longitudinally and larvae feed inside, causing white streaks.",
                        prevention: "Encourage natural predators. Spray Cartap Hydrochloride 50% SP (1g/L)."
                    },
                    highTemp: {
                        soil: "Coastal Alluvial, Red Sandy Loam",
                        range: "32°C - 40°C",
                        suitable: "Mango, Cashew, Guava",
                        why: "High temperature and coastal humidity aid fruit setting, development, and maturation.",
                        growth: "Flowering in Dec-Mar, Harvest in Apr-Jun.",
                        fertilizer: "High Potassium and Micro-nutrients (Boron, Zinc) for fruit quality.",
                        irrigation: "Drip irrigation to maintain consistent soil moisture. Mulching is beneficial.",
                        disease: "Mango Fruit Fly",
                        symptoms: "Maggots inside fruits, premature fruit drop, oozing sap.",
                        prevention: "Use Methyl Eugenol traps @ 10/acre. Bag fruits or spray Malathion 50% EC."
                    }
                }
            },
            "Chennai": {

                rainfall: 1400,
                crops: {
                    lowTemp: {
                        soil: "Sandy, Sandy Loam",
                        range: "18°C - 25°C",
                        suitable: "Leafy Vegetables (Spinach, Coriander), Carrot, Radish",
                        why: "Sandy loam is easy for root penetration. Cool weather prevents bolting in leafy vegetables.",
                        growth: "Nov - Feb.",
                        fertilizer: "Nitrogen-rich fertilizers (e.g., 100:50:50 NPK kg/ha for leafy greens).",
                        irrigation: "Frequent light sprinkler or drip irrigation to maintain moisture.",
                        disease: "Damping Off in seedlings",
                        symptoms: "Water-soaked lesions on stems at soil level, causing seedlings to collapse.",
                        prevention: "Use well-drained soil media. Treat seeds with Trichoderma viride (4 g/kg seed)."
                    },
                    mediumTemp: {
                        soil: "Sandy, Sandy Loam",
                        range: "25°C - 32°C",
                        suitable: "Short-duration Paddy, Fodder Crops (Sorghum, Maize)",
                        why: "Utilizes seasonal rainfall for quick-growing crops. Sandy soil drains well.",
                        growth: "Kuruvai Paddy: Sep - Dec.",
                        fertilizer: "Balanced NPK (100:50:50 kg/ha). Use slow-release nitrogen fertilizers.",
                        irrigation: "Largely rain-fed. Supplemental irrigation if rains are erratic.",
                        disease: "Rice Sheath Blight",
                        symptoms: "Oval or irregular greyish spots on leaf sheaths, leading to unfilled grains.",
                        prevention: "Avoid excess nitrogen. Spray Validamycin 3% L (2 ml/L)."
                    },
                    highTemp: {
                        soil: "Sandy, Sandy Loam",
                        range: "32°C - 40°C",
                        suitable: "Coconut, Guava, Moringa (Drumstick)",
                        why: "Deep-rooted trees that can access groundwater and tolerate high temperatures.",
                        growth: "Year-round production.",
                        fertilizer: "Regular application of Organic Manure and Potassium.",
                        irrigation: "Deep, infrequent irrigation to encourage deep root growth.",
                        disease: "Coconut Mite",
                        symptoms: "Yellowish-brown patches on nuts, stunted nut development.",
                        prevention: "Spray Wettable Sulfur 80% WP (5g/L) on infected bunches."
                    }
                }
            },
            "Coimbatore": {

                rainfall: 700,
                crops: {
                    lowTemp: {
                        soil: "Black Loam, Red Sandy, Clay Loam",
                        range: "18°C - 25°C",
                        suitable: "Turmeric, Banana, Vegetables",
                        why: "Mild temperatures are ideal for turmeric rhizome development and banana quality.",
                        growth: "Turmeric: May - Feb (9 months). Banana: Year-round.",
                        fertilizer: "For Turmeric: High Nitrogen and Potassium (120:60:150 NPK kg/ha).",
                        irrigation: "Drip irrigation twice or thrice a week. Mulch to conserve moisture.",
                        disease: "Turmeric Rhizome Rot",
                        symptoms: "Yellowing of leaves, soft rot and decay of rhizomes.",
                        prevention: "Treat rhizomes with Mancozeb 75% WP (3g/L) before planting."
                    },
                    mediumTemp: {
                        soil: "Black Loam, Red Sandy, Clay Loam",
                        range: "25°C - 32°C",
                        suitable: "Tapioca, Maize, Groundnut",
                        why: "Good moisture for root establishment and grain filling. Red sandy soil offers drainage.",
                        growth: "Jun - Dec (Tapioca), Jun - Sep (Maize).",
                        fertilizer: "For Tapioca: High Potassium (100:100:150 NPK kg/ha).",
                        irrigation: "Largely rain-fed. Provide life-saving irrigation if dry spells occur.",
                        disease: "Tapioca Mosaic Virus",
                        symptoms: "Mottling and mosaic pattern on leaves, stunted growth.",
                        prevention: "Use disease-free stem cuttings. Rogue out infected plants."
                    },
                    highTemp: {
                        soil: "Black Loam, Red Sandy, Clay Loam",
                        range: "32°C - 40°C",
                        suitable: "Cotton, Sorghum, Pearl Millet",
                        why: "Black soil's moisture retention supports these hardy, drought-tolerant crops.",
                        growth: "Apr - Aug.",
                        fertilizer: "For Cotton: 80:40:40 NPK kg/ha. For Millets: 50:25:25 NPK kg/ha.",
                        irrigation: "Drip irrigation is highly efficient.",
                        disease: "Cotton Bollworm",
                        symptoms: "Holes in flower buds and bolls.",
                        prevention: "Use pheromone traps, spray Neem Oil or Emamectin Benzoate."
                    }
                }
            },
            "Cuddalore": {

                rainfall: 1400,
                crops: {
                    lowTemp: {
                        soil: "Coastal Alluvial, Clay, Sandy",
                        range: "18°C - 25°C",
                        suitable: "Pulses (Black Gram, Green Gram), Vegetables",
                        why: "Milder temperatures and residual soil moisture are ideal for pulse cultivation.",
                        growth: "Nov - Feb.",
                        fertilizer: "For Pulses: 25:50:25 kg NPK/ha + Rhizobium culture.",
                        irrigation: "2-3 light irrigations. Drip irrigation for vegetables.",
                        disease: "Powdery Mildew in Pulses",
                        symptoms: "White powdery patches on leaves and stems.",
                        prevention: "Spray Wettable Sulfur 80% WP (3g/L) or Carbendazim."
                    },
                    mediumTemp: {
                        soil: "Coastal Alluvial, Clay, Sandy",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Sugarcane",
                        why: "Heavy monsoon provides ample water for water-demand crops in fertile alluvial soils.",
                        growth: "Samba Paddy: Aug - Jan. Sugarcane: Year-round.",
                        fertilizer: "For Paddy: 120:50:50 kg NPK/ha. For Sugarcane: 275:60:115 kg NPK/ha.",
                        irrigation: "Primarily rain-fed. Ensure proper drainage in clay soils.",
                        disease: "Rice Blast",
                        symptoms: "Diamond-shaped spots on leaves, neck rot.",
                        prevention: "Use resistant varieties, avoid excess nitrogen, spray Tricyclazole."
                    },
                    highTemp: {
                        soil: "Coastal Alluvial, Clay, Sandy",
                        range: "32°C - 40°C",
                        suitable: "Cashew, Mango, Groundnut",
                        why: "Heat-tolerant crops well-adapted to coastal conditions.",
                        growth: "Cashew flowering (Dec-Mar), Nut development (Mar-May).",
                        fertilizer: "For Cashew: 500:125:125 g NPK/tree. For Groundnut: 20:60:40 kg NPK/ha + Gypsum.",
                        irrigation: "Life-saving irrigation for orchards. Drip irrigation for groundnut.",
                        disease: "Tea Mosquito Bug (in Cashew)",
                        symptoms: "Sooty mold on panicles, flower and nut abortion.",
                        prevention: "Monitor orchards, spray Monocrotophos 36% SL during flowering."
                    }
                }
            },
            "Dharmapuri": {

                rainfall: 900,
                crops: {
                    lowTemp: {
                        soil: "Red Sandy Loam",
                        range: "18°C - 25°C",
                        suitable: "Sorghum, Maize, Bengal Gram",
                        why: "Cool, dry weather ideal for grain filling and maturation.",
                        growth: "Nov - Feb.",
                        fertilizer: "For Sorghum: 80:40:40 kg NPK/ha. For Bengal Gram: 25:75:25 kg NPK/ha.",
                        irrigation: "1-2 irrigations at critical stages.",
                        disease: "Grain Mold in Sorghum",
                        symptoms: "Moldy appearance on grains, discoloration.",
                        prevention: "Use resistant varieties, harvest promptly after maturity."
                    },
                    mediumTemp: {
                        soil: "Red Sandy Loam",
                        range: "25°C - 32°C",
                        suitable: "Tomato, Onion, Sorghum",
                        why: "Rainfall helps in transplanting and establishment. Red sandy loam provides drainage.",
                        growth: "Sep - Dec.",
                        fertilizer: "For Tomato: 150:100:100 kg NPK/ha. For Onion: 120:60:60 kg NPK/ha.",
                        irrigation: "Rain-fed establishment with supplemental drip irrigation.",
                        disease: "Tomato Late Blight",
                        symptoms: "Water-soaked lesions on leaves, white mold, fruit rot.",
                        prevention: "Spray Mancozeb 75% WP (2g/L) or Metalaxyl 8% + Mancozeb 64% WP."
                    },
                    highTemp: {
                        soil: "Red Sandy Loam",
                        range: "32°C - 40°C",
                        suitable: "Mango, Ragi (Finger Millet)",
                        why: "Mango trees access deep water. Ragi is highly drought-resistant.",
                        growth: "Mango harvest (Apr-Jun). Ragi: Apr - Jul.",
                        fertilizer: "For Mango: 900:250:900 g NPK/tree/year. For Ragi: 50:40:40 kg NPK/ha.",
                        irrigation: "Drip irrigation for mango. Ragi requires 2-3 irrigations.",
                        disease: "Mango Anthracnose",
                        symptoms: "Black spots on leaves, flowers, fruits; fruit rot.",
                        prevention: "Prune for air circulation, spray Copper Oxychloride 50% WP (3g/L)."
                    }
                }
            },
            "Dindigul": {

                rainfall: 850,
                crops: {
                    lowTemp: {
                        soil: "Black, Red Loam, Sandy",
                        range: "18°C - 25°C",
                        suitable: "Banana, Flowers (Marigold, Chrysanthemum)",
                        why: "Frost-free winter excellent for banana bunch development and flower quality.",
                        growth: "Banana: Year-round. Flowers: Nov - Feb.",
                        fertilizer: "For Banana: 200:100:300 g NPK/plant. For Flowers: 120:180:120 kg NPK/ha.",
                        irrigation: "Regular drip irrigation. Mulching to conserve moisture.",
                        disease: "Banana Sigatoka Leaf Spot",
                        symptoms: "Yellow streaks turning into black spots, reduced yield.",
                        prevention: "Remove infected leaves, spray Chlorothalonil 75% WP (2g/L)."
                    },
                    mediumTemp: {
                        soil: "Black, Red Loam, Sandy",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Millet (Kambu, Thinai)",
                        why: "Utilizes North-East Monsoon. Varied soil types support different millets.",
                        growth: "Oct - Jan.",
                        fertilizer: "For Paddy: 120:50:50 kg NPK/ha. For Millets: 40:30:30 kg NPK/ha.",
                        irrigation: "Rain-fed with supplemental irrigation.",
                        disease: "Rice Stem Borer",
                        symptoms: "'Dead heart' in seedlings, 'White ear' at heading.",
                        prevention: "Use light traps, spray Cartap Hydrochloride."
                    },
                    highTemp: {
                        soil: "Black, Red Loam, Sandy",
                        range: "32°C - 40°C",
                        suitable: "Grapes, Guava",
                        why: "Black soil retains moisture for grapes. Warm, dry climate reduces fungal diseases.",
                        growth: "Pruning in Apr, Harvest in Jun-Jul.",
                        fertilizer: "For Grapes: 800:500:1000 g NPK/vine/year. High Potassium crucial.",
                        irrigation: "Drip irrigation essential. Regulated Deficit Irrigation improves quality.",
                        disease: "Grape Powdery Mildew",
                        symptoms: "White powdery growth on leaves and berries, berry cracking.",
                        prevention: "Spray Wettable Sulfur (3g/L) or Dinocap 48% EC (1ml/L)."
                    }
                }
            },
            "Erode": {

                rainfall: 700,
                crops: {
                    lowTemp: {
                        soil: "Black, Alluvial, Red",
                        range: "18°C - 25°C",
                        suitable: "Banana, Coconut, Vegetables",
                        why: "Mild winter ideal for fruit development in banana and coconut.",
                        growth: "Year-round, quality high in winter.",
                        fertilizer: "For Banana: 200:100:300 g NPK/plant.",
                        irrigation: "Regular drip irrigation. Mulching beneficial.",
                        disease: "Turmeric Rhizome Rot",
                        symptoms: "Yellowing of leaves, soft rot of rhizomes.",
                        prevention: "Treat rhizomes with Mancozeb before planting, ensure good drainage."
                    },
                    mediumTemp: {
                        soil: "Black, Alluvial, Red",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Pulses, Cotton",
                        why: "South-West Monsoon provides moisture. Black soil ideal for cotton.",
                        growth: "Kuruvai Paddy: Jun - Sep. Cotton: Aug - Dec.",
                        fertilizer: "For Paddy: 100:50:50 kg NPK/ha. For Cotton: 80:40:40 kg NPK/ha.",
                        irrigation: "Rain-fed for establishment, supplemental for cotton.",
                        disease: "Cotton Leaf Reddening",
                        symptoms: "Reddening of leaves due to water stress and nutrient imbalance.",
                        prevention: "Ensure timely irrigation, apply Potassium and Micronutrients."
                    },
                    highTemp: {
                        soil: "Black, Alluvial, Red",
                        range: "32°C - 40°C",
                        suitable: "Turmeric, Sugarcane",
                        why: "Summer heat promotes vigorous vegetative growth. Fertile soils retain moisture.",
                        growth: "Turmeric planted in Apr-May. Sugarcane: 12-month cycle.",
                        fertilizer: "For Turmeric: 120:60:150 kg NPK/ha. For Sugarcane: 275:60:115 kg NPK/ha.",
                        irrigation: "Drip irrigation highly beneficial, prevents rhizome rot.",
                        disease: "Sugarcane Smut",
                        symptoms: "Long, black whip-like structure emerging from shoot.",
                        prevention: "Use disease-free setts, treat setts with Carbendazim before planting."
                    }
                }
            },
            "Kallakurichi": {

                rainfall: 1100,
                crops: {
                    lowTemp: {
                        soil: "Red Loam, Clay Loam",
                        range: "18°C - 25°C",
                        suitable: "Pulses (Black Gram, Green Gram), Vegetables",
                        why: "Residual soil moisture after monsoon supports short-duration crops.",
                        growth: "Nov - Feb.",
                        fertilizer: "For Pulses: 25:50:25 kg NPK/ha + Rhizobium culture.",
                        irrigation: "1-2 light irrigations if necessary.",
                        disease: "Pod Borer in Pulses",
                        symptoms: "Holes in pods, larvae feeding on seeds.",
                        prevention: "Spray NSKE (5%) or Quinalphos 25% EC."
                    },
                    mediumTemp: {
                        soil: "Red Loam, Clay Loam",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Groundnut, Pulses",
                        why: "Primary cropping season. Heavy rainfall meets water needs.",
                        growth: "Samba Paddy: Aug - Jan. Groundnut: Sep - Dec.",
                        fertilizer: "For Paddy: 120:50:50 kg NPK/ha. For Groundnut: 20:60:40 kg NPK/ha + Gypsum.",
                        irrigation: "Largely rain-fed. Ensure drainage in clay soils.",
                        disease: "Rice Brown Spot",
                        symptoms: "Oval brown spots on leaves and grains, 'dirty panicle' appearance.",
                        prevention: "Use healthy seeds, spray Mancozeb 75% WP (2g/L)."
                    },
                    highTemp: {
                        soil: "Red Loam, Clay Loam",
                        range: "32°C - 40°C",
                        suitable: "Sugarcane, Mango, Cashew",
                        why: "Established crops withstand heat using residual soil moisture.",
                        growth: "Sugarcane: 12-month cycle. Mango: Harvest (Apr-Jun).",
                        fertilizer: "For Sugarcane: 275:60:115 kg NPK/ha. For Mango: 900:250:900 g NPK/tree/year.",
                        irrigation: "Drip irrigation essential. Sugarcane requires frequent irrigation.",
                        disease: "Sugarcane Red Rot",
                        symptoms: "Reddening of internal tissue with white patches, withering.",
                        prevention: "Use disease-free setts, avoid ratooning in infected fields."
                    }
                }
            },
            "Kancheepuram": {

                rainfall: 1200,
                crops: {
                    lowTemp: {
                        soil: "Coastal Alluvial, Red Sandy",
                        range: "18°C - 25°C",
                        suitable: "Flowers (Jasmine, Tuberose)",
                        why: "Cool weather enhances flower fragrance and quality.",
                        growth: "Nov - Mar.",
                        fertilizer: "High Phosphorus (e.g., 120:180:120 kg NPK/ha for Jasmine).",
                        irrigation: "Drip irrigation to keep foliage dry.",
                        disease: "Bud Worm in Jasmine",
                        symptoms: "Feeding on flower buds, webbing.",
                        prevention: "Spray Dichlorvos 76% EC (0.5 ml/L)."
                    },
                    mediumTemp: {
                        soil: "Coastal Alluvial, Red Sandy",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Groundnut",
                        why: "Ideal for alluvial plains. Heavy rainfall meets paddy's water demand.",
                        growth: "Samba Paddy: Aug - Jan.",
                        fertilizer: "For Paddy: 120:50:50 kg NPK/ha. Use Zinc Sulphate.",
                        irrigation: "Primarily rain-fed.",
                        disease: "Rice Tungro Virus",
                        symptoms: "Stunting, yellow-orange leaf discoloration.",
                        prevention: "Control green leafhopper vectors, use resistant varieties."
                    },
                    highTemp: {
                        soil: "Coastal Alluvial, Red Sandy",
                        range: "32°C - 40°C",
                        suitable: "Casuarina, Coconut",
                        why: "Tolerant to coastal heat and saline conditions.",
                        growth: "Year-round.",
                        fertilizer: "For Casuarina: 50:25:25 g NPK/tree.",
                        irrigation: "Life-saving irrigation for young trees.",
                        disease: "Stem Bleeding in Coconut",
                        symptoms: "Oozing reddish-brown fluid from trunk cracks.",
                        prevention: "Apply Bordeaux paste, avoid mechanical injury."
                    }
                }
            },
            "Kanyakumari": {

                rainfall: 1500,
                crops: {
                    lowTemp: {
                        soil: "Lateritic, Alluvial",
                        range: "18°C - 25°C",
                        suitable: "Clove, Nutmeg",
                        why: "Unique humid, tropical climate perfect for high-value spices.",
                        growth: "Year-round, flowering influenced by rainfall.",
                        fertilizer: "For Clove: 300:100:200 g NPK/tree/year. High organic matter.",
                        irrigation: "Maintain soil moisture with mulch and irrigation.",
                        disease: "Clove Shoot Borer",
                        symptoms: "Wilting shoots, bore holes.",
                        prevention: "Prune and destroy infected shoots, spray Monocrotophos."
                    },
                    mediumTemp: {
                        soil: "Lateritic, Alluvial",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Tapioca",
                        why: "Two monsoons allow for two paddy crops. Lateritic soil drains well.",
                        growth: "Viruppu (Apr-Sep) & Mundakan (Sep-Jan) Paddy.",
                        fertilizer: "For Paddy: 100:50:50 kg NPK/ha per season.",
                        irrigation: "Largely rain-fed.",
                        disease: "Tapioca Mosaic Virus",
                        symptoms: "Leaf mosaic, stunting.",
                        prevention: "Use disease-free cuttings."
                    },
                    highTemp: {
                        soil: "Lateritic, Alluvial",
                        range: "32°C - 40°C",
                        suitable: "Rubber, Banana",
                        why: "High humidity and distributed rainfall ideal for rubber latex and banana.",
                        growth: "Year-round.",
                        fertilizer: "For Rubber: 300:100:200 g NPK/tree/year.",
                        irrigation: "Drip irrigation during dry spells.",
                        disease: "Banana Bunchy Top Virus",
                        symptoms: "Dark green streaks on leaves, stunted growth.",
                        prevention: "Use virus-free suckers, rogue infected plants."
                    }
                }
            },
            "Karur": {

                rainfall: 700,
                crops: {
                    lowTemp: {
                        soil: "Black, Red Sandy, Clay Loam",
                        range: "18°C - 25°C",
                        suitable: "Banana, Pulses",
                        why: "Mild winter for banana bunch development.",
                        growth: "Nov - Feb.",
                        fertilizer: "For Banana: 200:100:300 g NPK/plant.",
                        irrigation: "Regular drip irrigation.",
                        disease: "Banana Sigatoka",
                        symptoms: "Leaf spots, reduced yield.",
                        prevention: "Remove infected leaves, spray Chlorothalonil."
                    },
                    mediumTemp: {
                        soil: "Black, Red Sandy, Clay Loam",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Sugarcane",
                        why: "Utilizes monsoon for water-intensive crops.",
                        growth: "Samba Paddy: Aug - Jan.",
                        fertilizer: "For Paddy: 120:50:50 kg NPK/ha.",
                        irrigation: "Rain-fed with supplemental irrigation.",
                        disease: "Sugarcane Mealybug",
                        symptoms: "White waxy masses on canes, sooty mold.",
                        prevention: "Release biocontrol agents like Cryptolaemus ladybird beetle."
                    },
                    highTemp: {
                        soil: "Black, Red Sandy, Clay Loam",
                        range: "32°C - 40°C",
                        suitable: "Cotton, Tapioca",
                        why: "Black soil ideal for cotton. Tapioca is drought-tolerant.",
                        growth: "Cotton: Apr - Aug. Tapioca: Year-round.",
                        fertilizer: "For Cotton: 80:40:40 kg NPK/ha. For Tapioca: 100:100:150 kg NPK/ha.",
                        irrigation: "Drip irrigation crucial.",
                        disease: "Cotton Leaf Roller",
                        symptoms: "Leaves folded and fed upon.",
                        prevention: "Spray Quinalphos 25% EC."
                    }
                }
            },
            "Krishnagiri": {

                rainfall: 830,
                crops: {
                    lowTemp: {
                        soil: "Red Loam, Black, Sandy",
                        range: "18°C - 25°C",
                        suitable: "Flowers, Vegetables",
                        why: "Ideal climate for high-quality flowers and vegetables.",
                        growth: "Nov - Mar.",
                        fertilizer: "For Marigold: 120:180:120 kg NPK/ha.",
                        irrigation: "Drip irrigation.",
                        disease: "Damping Off in seedlings",
                        symptoms: "Seedling collapse.",
                        prevention: "Use Trichoderma treated seeds."
                    },
                    mediumTemp: {
                        soil: "Red Loam, Black, Sandy",
                        range: "25°C - 32°C",
                        suitable: "Tomato, Onion, Maize",
                        why: "Rainfall helps in transplanting seedlings.",
                        growth: "Sep - Dec.",
                        fertilizer: "For Onion: 120:60:60 kg NPK/ha.",
                        irrigation: "Supplemental drip irrigation.",
                        disease: "Tomato Leaf Curl Virus",
                        symptoms: "Leaf curling, stunting.",
                        prevention: "Use resistant varieties, control whiteflies."
                    },
                    highTemp: {
                        soil: "Red Loam, Black, Sandy",
                        range: "32°C - 40°C",
                        suitable: "Mango, Tomato, Ragi",
                        why: "District is mango hub. Ragi is drought-resistant.",
                        growth: "Mango harvest (Apr-Jun). Ragi: Apr - Jul.",
                        fertilizer: "For Mango: 900:250:900 g NPK/tree/year.",
                        irrigation: "Drip irrigation for mango and tomato.",
                        disease: "Mango Fruit Fly",
                        symptoms: "Maggots in fruits.",
                        prevention: "Use Methyl Eugenol traps."
                    }
                }
            },
            "Madurai": {

                rainfall: 850,
                crops: {
                    lowTemp: {
                        soil: "Black, Red Loam, Sandy",
                        range: "18°C - 25°C",
                        suitable: "Banana, Guava, Vegetables",
                        why: "Frost-free winter for fruit and vegetable quality.",
                        growth: "Nov - Mar.",
                        fertilizer: "For Banana: 200:100:300 g NPK/plant.",
                        irrigation: "Regular drip irrigation.",
                        disease: "Banana Panama Wilt",
                        symptoms: "Yellowing leaves, vascular discoloration.",
                        prevention: "Use disease-free suckers, practice crop rotation."
                    },
                    mediumTemp: {
                        soil: "Black, Red Loam, Sandy",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Millet, Pulses",
                        why: "Main cropping season utilizing monsoon.",
                        growth: "Oct - Jan.",
                        fertilizer: "For Paddy: 120:50:50 kg NPK/ha.",
                        irrigation: "Rain-fed.",
                        disease: "Rice Leaf Folder",
                        symptoms: "Folded leaves.",
                        prevention: "Spray Cartap Hydrochloride."
                    },
                    highTemp: {
                        soil: "Black, Red Loam, Sandy",
                        range: "32°C - 40°C",
                        suitable: "Chillies, Cotton, Mango",
                        why: "Heat-tolerant crops. Black soil good for cotton.",
                        growth: "Chillies: Feb - Jun. Cotton: Apr - Aug.",
                        fertilizer: "For Chillies: 120:100:100 kg NPK/ha.",
                        irrigation: "Drip irrigation essential.",
                        disease: "Chilli Thrips",
                        symptoms: "Silvery streaks on leaves, distorted growth.",
                        prevention: "Spray Fipronil 5% SC."
                    }
                }
            },
            "Mayiladuthurai": {

                rainfall: 1200,
                crops: {
                    lowTemp: {
                        soil: "Deltaic Alluvial, Clay",
                        range: "18°C - 25°C",
                        suitable: "Banana, Betel Vine, Coconut",
                        why: "Mild winter and high humidity excellent for high-value crops.",
                        growth: "Year-round.",
                        fertilizer: "For Banana: 200:100:300 g NPK/plant.",
                        irrigation: "Regular drip or flood irrigation.",
                        disease: "Banana Sigatoka Leaf Spot",
                        symptoms: "Yellow streaks turning into black spots.",
                        prevention: "Remove infected leaves, spray Chlorothalonil."
                    },
                    mediumTemp: {
                        soil: "Deltaic Alluvial, Clay",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Sugarcane",
                        why: "Heart of Cauvery Delta. Heavy monsoon ideal for paddy.",
                        growth: "Samba Paddy: Aug - Jan.",
                        fertilizer: "For Paddy: 120:50:50 kg NPK/ha. Use Zinc Sulphate.",
                        irrigation: "Canal and rain-fed. Ensure drainage.",
                        disease: "Rice Sheath Blight",
                        symptoms: "Oval spots on leaf sheaths, unfilled grains.",
                        prevention: "Avoid dense planting, spray Validamycin."
                    },
                    highTemp: {
                        soil: "Deltaic Alluvial, Clay",
                        range: "32°C - 40°C",
                        suitable: "Black Gram, Green Gram, Gingelly",
                        why: "Short-duration crops using residual moisture and irrigation.",
                        growth: "Mar - Jun.",
                        fertilizer: "For Pulses: 25:50:25 kg NPK/ha + Rhizobium culture.",
                        irrigation: "2-3 light irrigations via drip or sprinkler.",
                        disease: "Powdery Mildew in Pulses",
                        symptoms: "White powdery patches on leaves.",
                        prevention: "Spray Wettable Sulfur 80% WP (3g/L)."
                    }
                }
            },
            "Nagapattinam": {

                rainfall: 1300,
                crops: {
                    lowTemp: {
                        soil: "Coastal Alluvial, Clay, Saline",
                        range: "18°C - 25°C",
                        suitable: "Groundnut, Pulses",
                        why: "Cooler temperatures good for pod formation. Helps soil improvement.",
                        growth: "Nov - Feb.",
                        fertilizer: "For Groundnut: 20:60:40 kg NPK/ha + Gypsum (500 kg/ha).",
                        irrigation: "Light, frequent irrigations with good quality water.",
                        disease: "Groundnut Rust",
                        symptoms: "Reddish-brown pustules on lower leaves.",
                        prevention: "Spray Mancozeb 75% WP (2g/L)."
                    },
                    mediumTemp: {
                        soil: "Coastal Alluvial, Clay, Saline",
                        range: "25°C - 32°C",
                        suitable: "Paddy (Salt-tolerant varieties), Groundnut",
                        why: "Monsoon rains help leach soil salinity, creating window for paddy.",
                        growth: "Samba Paddy: Aug - Jan.",
                        fertilizer: "For Paddy: 120:50:50 kg NPK/ha. Use Gypsum.",
                        irrigation: "Utilize canal water and rainfall. Ensure drainage.",
                        disease: "Rice Bacterial Leaf Blight (BLB)",
                        symptoms: "Water-soaked lesions on leaf margins, wilting.",
                        prevention: "Use BLB-resistant varieties, avoid waterlogging."
                    },
                    highTemp: {
                        soil: "Coastal Alluvial, Clay, Saline",
                        range: "32°C - 40°C",
                        suitable: "Casuarina, Tolerant Pulses",
                        why: "Casuarina grows well in sandy, saline soils.",
                        growth: "Year-round.",
                        fertilizer: "For Casuarina: 50:25:25 g NPK/tree.",
                        irrigation: "Life-saving irrigation to leach salts.",
                        disease: "Termite attack in Casuarina",
                        symptoms: "Wilting, root and wood damage.",
                        prevention: "Treat soil with Chlorpyriphos."
                    }
                }
            },
            "Namakkal": {

                rainfall: 800,
                crops: {
                    lowTemp: {
                        soil: "Red, Black, Clay Loam",
                        range: "18°C - 25°C",
                        suitable: "Tapioca, Groundnut, Flowers",
                        why: "Mild winter allows continued growth and is good for groundnut.",
                        growth: "Nov - Feb.",
                        fertilizer: "For Groundnut: 20:60:40 kg NPK/ha + Gypsum.",
                        irrigation: "Drip irrigation for water efficiency.",
                        disease: "Mango Malformation",
                        symptoms: "Compact, bunched vegetative growth.",
                        prevention: "Prune and destroy infected parts."
                    },
                    mediumTemp: {
                        soil: "Red, Black, Clay Loam",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Sorghum, Cotton",
                        why: "Utilizes monsoon for kharif crops. Black soil good for cotton.",
                        growth: "Oct - Jan.",
                        fertilizer: "For Paddy: 120:50:50 kg NPK/ha. For Cotton: 80:40:40 kg NPK/ha.",
                        irrigation: "Rain-fed with supplemental irrigation.",
                        disease: "Rice Leaf Blast",
                        symptoms: "Diamond-shaped spots on leaves.",
                        prevention: "Spray Tricyclazole at disease appearance."
                    },
                    highTemp: {
                        soil: "Red, Black, Clay Loam",
                        range: "32°C - 40°C",
                        suitable: "Tapioca, Mango",
                        why: "Tapioca highly drought-tolerant. Mango orchards established.",
                        growth: "Tapioca: Year-round. Mango: Harvest (Apr-Jun).",
                        fertilizer: "For Tapioca: 100:100:150 kg NPK/ha.",
                        irrigation: "Drip irrigation for tapioca; life-saving for mango.",
                        disease: "Tapioca Bacterial Blight",
                        symptoms: "Angular leaf spots, wilting.",
                        prevention: "Use resistant varieties, avoid water stress."
                    }
                }
            },
            "Nilgiris": {

                rainfall: 1800,
                crops: {
                    lowTemp: {
                        soil: "Hill Laterite, Forest Loam",
                        range: "5°C - 18°C",
                        suitable: "Potato, Garlic, Temperate Fruits",
                        why: "Winter used for second vegetable crop. Frost risk.",
                        growth: "Nov - Feb.",
                        fertilizer: "For Garlic: 100:75:75 kg NPK/ha.",
                        irrigation: "Sprinkler irrigation; protect from frost.",
                        disease: "Potato Early Blight",
                        symptoms: "Concentric rings on leaves, 'target spot'.",
                        prevention: "Spray Mancozeb or Chlorothalonil."
                    },
                    mediumTemp: {
                        soil: "Hill Laterite, Forest Loam",
                        range: "18°C - 25°C",
                        suitable: "Tea, Coffee",
                        why: "High rainfall and cool, misty weather perfect for plantations.",
                        growth: "Year-round.",
                        fertilizer: "For Tea: 300:100:150 kg NPK/ha.",
                        irrigation: "Generally rain-fed, irrigation during dry spells.",
                        disease: "Tea Blister Blight",
                        symptoms: "Small, pitted lesions on leaves.",
                        prevention: "Schedule Copper-based fungicide sprays during monsoon."
                    },
                    highTemp: {
                        soil: "Hill Laterite, Forest Loam",
                        range: "25°C - 32°C",
                        suitable: "Potato, Cabbage, Carrot",
                        why: "Cool summer ideal for temperate vegetables.",
                        growth: "Apr - Jul.",
                        fertilizer: "For Potato: 150:100:150 kg NPK/ha.",
                        irrigation: "Sprinkler irrigation.",
                        disease: "Potato Late Blight",
                        symptoms: "Water-soaked lesions, white mold, tuber rot.",
                        prevention: "Use resistant varieties, spray Mancozeb 75% WP (2g/L)."
                    }
                }
            },
            "Perambalur": {

                rainfall: 900,
                crops: {
                    lowTemp: {
                        soil: "Black soil, Red Loam",
                        range: "18°C - 25°C",
                        suitable: "Groundnut, Bengal Gram",
                        why: "Ideal weather for pod development.",
                        growth: "Nov - Feb.",
                        fertilizer: "For Groundnut: 20:60:40 kg NPK/ha + Gypsum.",
                        irrigation: "2-3 light irrigations.",
                        disease: "Root Rot in Pulses",
                        symptoms: "Yellowing, wilting, root decay.",
                        prevention: "Treat seeds with Trichoderma, ensure drainage."
                    },
                    mediumTemp: {
                        soil: "Black soil, Red Loam",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Sugarcane, Sorghum",
                        why: "Main season using monsoon rains.",
                        growth: "Samba Paddy: Aug - Jan.",
                        fertilizer: "For Paddy: 120:50:50 kg NPK/ha.",
                        irrigation: "Canal and rain-fed.",
                        disease: "Sugarcane Grassy Shoot",
                        symptoms: "Profuse tillering with yellow, grassy leaves.",
                        prevention: "Use certified setts, rogue infected plants."
                    },
                    highTemp: {
                        soil: "Black soil, Red Loam",
                        range: "32°C - 40°C",
                        suitable: "Cotton, Pulses (Horse Gram)",
                        why: "Drought-tolerant crops utilize black soil's moisture.",
                        growth: "Cotton: Apr - Aug.",
                        fertilizer: "For Cotton: 80:40:40 kg NPK/ha.",
                        irrigation: "Drip irrigation essential.",
                        disease: "Cotton Aphids",
                        symptoms: "Curling leaves, sticky honeydew, sooty mold.",
                        prevention: "Release ladybird beetles, spray Dimethoate 30% EC."
                    }
                }
            },
            "Pudukkottai": {

                rainfall: 900,
                crops: {
                    lowTemp: {
                        soil: "Sandy, Red Loam, Black",
                        range: "18°C - 25°C",
                        suitable: "Chillies, Pulses",
                        why: "Residual moisture supports these crops.",
                        growth: "Nov - Feb.",
                        fertilizer: "For Chillies: 120:100:100 kg NPK/ha.",
                        irrigation: "1-2 light irrigations.",
                        disease: "Collar Rot in Groundnut",
                        symptoms: "Seed rot and seedling death.",
                        prevention: "Treat seeds with Thiram."
                    },
                    mediumTemp: {
                        soil: "Sandy, Red Loam, Black",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Millet, Groundnut",
                        why: "Utilizes North-East Monsoon.",
                        growth: "Oct - Jan.",
                        fertilizer: "For Paddy: 120:50:50 kg NPK/ha. For Millet: 40:30:30 kg NPK/ha.",
                        irrigation: "Rain-fed.",
                        disease: "Rice Gall Midge",
                        symptoms: "'Silver shoot' or 'onion leaf' appearance.",
                        prevention: "Use resistant varieties (e.g., CO 51)."
                    },
                    highTemp: {
                        soil: "Sandy, Red Loam, Black",
                        range: "32°C - 40°C",
                        suitable: "Cashew, Pulses",
                        why: "Cashew well-adapted to sandy, drought-prone conditions.",
                        growth: "Cashew: Flowering (Dec-Mar), Nut development (Mar-May).",
                        fertilizer: "For Cashew: 500:125:125 g NPK/tree.",
                        irrigation: "Life-saving irrigation during dry spells.",
                        disease: "Cashew Dieback",
                        symptoms: "Drying of shoots from tip backwards.",
                        prevention: "Prune infected branches, apply Bordeaux paste."
                    }
                }
            },
            "Ramanathapuram": {

                rainfall: 830,
                crops: {
                    lowTemp: {
                        soil: "Sandy, Coastal Saline",
                        range: "18°C - 25°C",
                        suitable: "Groundnut, Bengal Gram",
                        why: "Cooler temperatures reduce evaporation stress, aiding pod formation.",
                        growth: "Nov - Feb.",
                        fertilizer: "For Groundnut: 20:60:40 kg NPK/ha + Gypsum (500 kg/ha).",
                        irrigation: "2-3 light irrigations if soil moisture low.",
                        disease: "Groundnut Leaf Spot (Tikka)",
                        symptoms: "Circular brown/black spots on leaves.",
                        prevention: "Spray Mancozeb 75% WP (2g/L)."
                    },
                    mediumTemp: {
                        soil: "Sandy, Coastal Saline",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Pulses (Black Gram)",
                        why: "Main season attempts to utilize limited rainfall.",
                        growth: "Oct - Jan.",
                        fertilizer: "For Paddy: 100:50:50 kg NPK/ha. Use Zinc Sulphate.",
                        irrigation: "Rain-fed, dependent on monsoon.",
                        disease: "Rice Leaf Folder",
                        symptoms: "Leaves folded and fed upon.",
                        prevention: "Spray Cartap Hydrochloride 50% SP (1g/L)."
                    },
                    highTemp: {
                        soil: "Sandy, Coastal Saline",
                        range: "32°C - 40°C",
                        suitable: "Pearl Millet (Kambu), Pulses (Horse Gram)",
                        why: "Highly drought-tolerant crops suited for hot, dry climate.",
                        growth: "Apr - Jul.",
                        fertilizer: "Low dose; 40:30:30 kg NPK/ha. Focus on organic manures.",
                        irrigation: "Life-saving drip irrigation crucial. Rainwater harvesting.",
                        disease: "Millet Downy Mildew",
                        symptoms: "Yellowing leaves, white fungal growth underside.",
                        prevention: "Treat seeds with Metalaxyl, practice crop rotation."
                    }
                }
            },
            "Ranipet": {

                rainfall: 950,
                crops: {
                    lowTemp: {
                        soil: "Red Sandy, Clay Loam",
                        range: "18°C - 25°C",
                        suitable: "Flowers (Jasmine, Marigold), Groundnut",
                        why: "Cool, pleasant weather ideal for flower production and groundnut.",
                        growth: "Nov - Mar.",
                        fertilizer: "For Jasmine: 120:180:120 kg NPK/ha.",
                        irrigation: "Drip irrigation to keep foliage dry.",
                        disease: "Bud Worm in Jasmine",
                        symptoms: "Feeding on flower buds, webbing.",
                        prevention: "Spray Dichlorvos 76% EC (0.5 ml/L)."
                    },
                    mediumTemp: {
                        soil: "Red Sandy, Clay Loam",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Sugarcane",
                        why: "Primary season utilizing North-East Monsoon.",
                        growth: "Samba Paddy: Aug - Jan.",
                        fertilizer: "For Paddy: 120:50:50 kg NPK/ha.",
                        irrigation: "Canal and rain-fed.",
                        disease: "Rice Stem Borer",
                        symptoms: "'Dead heart' in seedlings, 'White ear' at heading.",
                        prevention: "Use light traps, release Trichogramma parasitoids."
                    },
                    highTemp: {
                        soil: "Red Sandy, Clay Loam",
                        range: "32°C - 40°C",
                        suitable: "Mango, Guava, Vegetables",
                        why: "Established orchards withstand heat. Short-duration vegetables possible.",
                        growth: "Mango harvest (Apr-Jun). Vegetables: Mar - Jun.",
                        fertilizer: "For Mango: 900:250:900 g NPK/tree/year.",
                        irrigation: "Drip irrigation essential for all crops.",
                        disease: "Mango Hopper",
                        symptoms: "Hopping insects on inflorescence, sooty mold.",
                        prevention: "Spray Dimethoate 30% EC (2 ml/L) at flowering."
                    }
                }
            },
            "Salem": {

                rainfall: 1000,
                crops: {
                    lowTemp: {
                        soil: "Red, Black, Clay Loam",
                        range: "18°C - 25°C",
                        suitable: "Banana, Coconut, Vegetables",
                        why: "Mild winter supports fruit development.",
                        growth: "Year-round.",
                        fertilizer: "For Banana: 200:100:300 g NPK/plant.",
                        irrigation: "Regular drip irrigation.",
                        disease: "Banana Panama Wilt",
                        symptoms: "Yellowing outer leaves, splitting pseudostem, vascular discoloration.",
                        prevention: "Use disease-free suckers, practice crop rotation."
                    },
                    mediumTemp: {
                        soil: "Red, Black, Clay Loam",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Sorghum, Cotton",
                        why: "Main season for paddy in valleys and cotton in black soil.",
                        growth: "Oct - Jan.",
                        fertilizer: "For Paddy: 120:50:50 kg NPK/ha. For Cotton: 80:40:40 kg NPK/ha.",
                        irrigation: "Rain-fed with supplemental irrigation.",
                        disease: "Rice Neck Blast",
                        symptoms: "Rotting neck of panicle, 'white ear', chaffy grains.",
                        prevention: "Spray Carbendazim 50% WP (1g/L) at heading."
                    },
                    highTemp: {
                        soil: "Red, Black, Clay Loam",
                        range: "32°C - 40°C",
                        suitable: "Mango, Tapioca",
                        why: "Mango major crop. Tapioca drought-tolerant in red soils.",
                        growth: "Mango harvest (Apr-Jun). Tapioca: Year-round.",
                        fertilizer: "For Tapioca: 100:100:150 kg NPK/ha.",
                        irrigation: "Drip irrigation for water efficiency.",
                        disease: "Mango Sooty Mold",
                        symptoms: "Black sooty coating on leaves.",
                        prevention: "Control sap-sucking insects."
                    }
                }
            },
            "Sivaganga": {

                rainfall: 900,
                crops: {
                    lowTemp: {
                        soil: "Sandy, Red Loam, Clay",
                        range: "18°C - 25°C",
                        suitable: "Chillies, Groundnut",
                        why: "Residual soil moisture supports crops.",
                        growth: "Nov - Feb.",
                        fertilizer: "For Chillies: 120:100:100 kg NPK/ha.",
                        irrigation: "1-2 light irrigations.",
                        disease: "Groundnut Leaf Miner",
                        symptoms: "Serpentine mines on leaves.",
                        prevention: "Spray Neem Oil (5%) or Monocrotophos."
                    },
                    mediumTemp: {
                        soil: "Sandy, Red Loam, Clay",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Groundnut, Pulses",
                        why: "Main season utilizing North-East Monsoon.",
                        growth: "Oct - Jan.",
                        fertilizer: "For Paddy: 120:50:50 kg NPK/ha. For Groundnut: 20:60:40 kg NPK/ha.",
                        irrigation: "Primarily rain-fed.",
                        disease: "Rice Thrips",
                        symptoms: "Silvery streaks on leaves, distorted growth.",
                        prevention: "Conserve predator spiders, spray Fipronil."
                    },
                    highTemp: {
                        soil: "Sandy, Red Loam, Clay",
                        range: "32°C - 40°C",
                        suitable: "Pearl Millet, Pulses (Horse Gram)",
                        why: "Drought-resistant crops essential for dry summer.",
                        growth: "Apr - Jul.",
                        fertilizer: "Low dose; 40:30:30 kg NPK/ha for millets.",
                        irrigation: "Life-saving irrigation through drip system.",
                        disease: "Millet Shoot Fly",
                        symptoms: "'Dead heart' in seedlings.",
                        prevention: "Treat seeds with Carbofuran, adjust sowing time."
                    }
                }
            },
            "Tenkasi": {

                rainfall: 1200,
                crops: {
                    lowTemp: {
                        soil: "Red Sandy, Black, Alluvial",
                        range: "18°C - 25°C",
                        suitable: "Clove, Nutmeg, Ginger",
                        why: "Frost-free, humid winter conducive for high-value spices.",
                        growth: "Year-round.",
                        fertilizer: "For Clove: 300:100:200 g NPK/tree/year.",
                        irrigation: "Maintain soil moisture with mulch.",
                        disease: "Pepper Quick Wilt",
                        symptoms: "Sudden wilting, death of vines, root rot.",
                        prevention: "Provide good drainage, drench with Bordeaux mixture."
                    },
                    mediumTemp: {
                        soil: "Red Sandy, Black, Alluvial",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Cardamom, Pepper",
                        why: "High rainfall and humid microclimate ideal for paddy and spices.",
                        growth: "Paddy: Oct - Jan. Spices: Year-round.",
                        fertilizer: "For Paddy: 120:50:50 kg NPK/ha.",
                        irrigation: "Rain-fed for paddy, irrigation for spices.",
                        disease: "Cardamom Capsule Borer",
                        symptoms: "Bore holes in capsules, webbing.",
                        prevention: "Remove and destroy bored capsules, spray Quinalphos."
                    },
                    highTemp: {
                        soil: "Red Sandy, Black, Alluvial",
                        range: "32°C - 40°C",
                        suitable: "Banana, Coconut",
                        why: "Reliable water sources support water-intensive crops.",
                        growth: "Year-round.",
                        fertilizer: "For Banana: 200:100:300 g NPK/plant.",
                        irrigation: "Regular drip or basin irrigation.",
                        disease: "Banana Corm Weevil",
                        symptoms: "Tunnels in corm, wilting, toppling.",
                        prevention: "Treat suckers with Chlorpyriphos."
                    }
                }
            },
            "Thanjavur": {

                rainfall: 1200,
                crops: {
                    lowTemp: {
                        soil: "Deltaic Alluvial, Clay",
                        range: "18°C - 25°C",
                        suitable: "Banana, Betel Vine, Coconut",
                        why: "High water table and mild climate support perennial crops.",
                        growth: "Year-round.",
                        fertilizer: "For Banana: 200:100:300 g NPK/plant.",
                        irrigation: "Regular irrigation essential.",
                        disease: "Sugarcane Woolly Aphid",
                        symptoms: "White waxy masses on leaves, sooty mold.",
                        prevention: "Release biocontrol agents like Cryptolaemus."
                    },
                    mediumTemp: {
                        soil: "Deltaic Alluvial, Clay",
                        range: "25°C - 32°C",
                        suitable: "Samba Paddy, Sugarcane",
                        why: "Main season benefits from monsoon and canal water.",
                        growth: "Samba Paddy: Aug - Jan.",
                        fertilizer: "For Paddy: 120:50:50 kg NPK/ha.",
                        irrigation: "Canal and rain-fed.",
                        disease: "Rice Bacterial Leaf Blight (BLB)",
                        symptoms: "Water-soaked lesions on margins, wilting.",
                        prevention: "Use BLB-resistant varieties, avoid waterlogging."
                    },
                    highTemp: {
                        soil: "Deltaic Alluvial, Clay",
                        range: "32°C - 40°C",
                        suitable: "Kuruvai Paddy, Black Gram, Gingelly",
                        why: "Extensive canal irrigation allows summer paddy despite heat.",
                        growth: "Kuruvai Paddy: Jun - Sep.",
                        fertilizer: "For Paddy: 120:50:50 kg NPK/ha. Split Nitrogen.",
                        irrigation: "Continuous canal irrigation required.",
                        disease: "Rice Hispa",
                        symptoms: "White streaks on leaves, scraping tissue.",
                        prevention: "Rake leaves, destroy grubs, spray Chlorpyriphos 20% EC."
                    }
                }
            },
            "Theni": {

                rainfall: 850,
                crops: {
                    lowTemp: {
                        soil: "Red Loam, Black, Sandy",
                        range: "18°C - 25°C",
                        suitable: "Banana, Tomato, Flowers",
                        why: "Frost-free winter excellent for banana and vegetable quality.",
                        growth: "Nov - Mar.",
                        fertilizer: "For Tomato: 150:100:100 kg NPK/ha.",
                        irrigation: "Regular drip irrigation.",
                        disease: "Banana Fusarium Wilt (Panama Wilt)",
                        symptoms: "Yellowing leaves, splitting pseudostem.",
                        prevention: "Use disease-free tissue-cultured plants."
                    },
                    mediumTemp: {
                        soil: "Red Loam, Black, Sandy",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Cotton, Cardamom (hills)",
                        why: "Monsoon supports paddy and cotton. Hills get rainfall for cardamom.",
                        growth: "Paddy: Oct - Jan.",
                        fertilizer: "For Paddy: 120:50:50 kg NPK/ha.",
                        irrigation: "Rain-fed for paddy, supplemental for cardamom.",
                        disease: "Cotton Wilt",
                        symptoms: "Wilting, drying plants, vascular browning.",
                        prevention: "Practice long crop rotation, use resistant varieties."
                    },
                    highTemp: {
                        soil: "Red Loam, Black, Sandy",
                        range: "32°C - 40°C",
                        suitable: "Grapes, Banana",
                        why: "Plains hot for grape maturation, hills provide cooler microclimate.",
                        growth: "Grape harvest (Apr-May). Banana: Year-round.",
                        fertilizer: "For Grapes: 800:500:1000 g NPK/vine/year.",
                        irrigation: "Drip irrigation essential.",
                        disease: "Grape Powdery Mildew",
                        symptoms: "White powdery growth on leaves and berries.",
                        prevention: "Spray Wettable Sulfur (3g/L) or Dinocap 48% EC."
                    }
                }
            },
            "Thoothukudi": {

                rainfall: 600,
                crops: {
                    lowTemp: {
                        soil: "Coastal Alluvial, Sandy, Saline",
                        range: "18°C - 25°C",
                        suitable: "Groundnut, Bengal Gram",
                        why: "Cooler temperatures reduce evaporation stress, aiding pods.",
                        growth: "Nov - Feb.",
                        fertilizer: "For Groundnut: 20:60:40 kg NPK/ha + Gypsum.",
                        irrigation: "2-3 light irrigations with good quality water.",
                        disease: "Pod Sucking Bug in Pulses",
                        symptoms: "Discolored, shriveled seeds.",
                        prevention: "Spray Monocrotophos 36% SL during pod formation."
                    },
                    mediumTemp: {
                        soil: "Coastal Alluvial, Sandy, Saline",
                        range: "25°C - 32°C",
                        suitable: "Paddy (Salt-tolerant), Pulses",
                        why: "Short monsoon utilized for salt-tolerant paddy.",
                        growth: "Oct - Jan.",
                        fertilizer: "For Paddy: 100:50:50 kg NPK/ha. Use Gypsum.",
                        irrigation: "Rain-fed and limited canal.",
                        disease: "Rice Sheath Blight",
                        symptoms: "Oval spots on leaf sheaths.",
                        prevention: "Avoid excess nitrogen, spray Validamycin."
                    },
                    highTemp: {
                        soil: "Coastal Alluvial, Sandy, Saline",
                        range: "32°C - 40°C",
                        suitable: "Pearl Millet, Pulses (Horse Gram)",
                        why: "Highly drought and heat-tolerant crops for dry, saline soils.",
                        growth: "Apr - Jul.",
                        fertilizer: "Low dose; 40:30:30 kg NPK/ha. Focus on organic manures.",
                        irrigation: "Life-saving drip irrigation with good water.",
                        disease: "Millet Ergot",
                        symptoms: "Honeydew secretion, sclerotia formation.",
                        prevention: "Use resistant varieties, treat seeds with brine."
                    }
                }
            },
            "Tiruchirappalli": {

                rainfall: 850,
                crops: {
                    lowTemp: {
                        soil: "Black, Alluvial, Red",
                        range: "18°C - 25°C",
                        suitable: "Turmeric, Maize, Flowers",
                        why: "Mild winter good for turmeric rhizome development and maize.",
                        growth: "Nov - Feb.",
                        fertilizer: "For Turmeric: 120:60:150 kg NPK/ha.",
                        irrigation: "Drip irrigation.",
                        disease: "Sugarcane Red Rot",
                        symptoms: "Reddening internal tissue with white patches.",
                        prevention: "Use disease-free setts, avoid ratooning."
                    },
                    mediumTemp: {
                        soil: "Black, Alluvial, Red",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Sugarcane",
                        why: "Main season utilizing monsoon and canal irrigation.",
                        growth: "Samba Paddy: Aug - Jan.",
                        fertilizer: "For Paddy: 120:50:50 kg NPK/ha.",
                        irrigation: "Canal and rain-fed.",
                        disease: "Rice Hispa",
                        symptoms: "White streaks on leaves.",
                        prevention: "Rake leaves to destroy grubs, spray Chlorpyriphos."
                    },
                    highTemp: {
                        soil: "Black, Alluvial, Red",
                        range: "32°C - 40°C",
                        suitable: "Banana, Tapioca",
                        why: "Cauvery water allows irrigation-intensive crops.",
                        growth: "Banana: Year-round. Tapioca: 10 months.",
                        fertilizer: "For Banana: 200:100:300 g NPK/plant.",
                        irrigation: "Drip irrigation highly beneficial.",
                        disease: "Banana Bunchy Top Virus",
                        symptoms: "Stunted growth, dark green streaks.",
                        prevention: "Use virus-free suckers, rogue infected plants."
                    }
                }
            },
            "Tirunelveli": {

                rainfall: 800,
                crops: {
                    lowTemp: {
                        soil: "Red Sandy, Black, Coastal Alluvial",
                        range: "18°C - 25°C",
                        suitable: "Mango, Cashew, Guava",
                        why: "Ideal climate for fruit setting and development.",
                        growth: "Flowering initiates in winter.",
                        fertilizer: "For Mango: 900:250:900 g NPK/tree/year.",
                        irrigation: "Light irrigation during flowering.",
                        disease: "Cotton Stainers",
                        symptoms: "Yellow stains on lint, bad opening bolls.",
                        prevention: "Hand-pick bugs, spray Dimethoate."
                    },
                    mediumTemp: {
                        soil: "Red Sandy, Black, Coastal Alluvial",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Pulses, Cotton",
                        why: "Main season utilizing North-East Monsoon.",
                        growth: "Oct - Jan.",
                        fertilizer: "For Paddy: 120:50:50 kg NPK/ha.",
                        irrigation: "Tank and rain-fed.",
                        disease: "Rice Leaf Folder",
                        symptoms: "Leaves folded and fed upon.",
                        prevention: "Spray Cartap Hydrochloride."
                    },
                    highTemp: {
                        soil: "Red Sandy, Black, Coastal Alluvial",
                        range: "32°C - 40°C",
                        suitable: "Banana, Coconut",
                        why: "River and tank irrigation support water-intensive crops.",
                        growth: "Year-round.",
                        fertilizer: "For Banana: 200:100:300 g NPK/plant.",
                        irrigation: "Drip or basin irrigation.",
                        disease: "Banana Corm Weevil",
                        symptoms: "Tunnels in corm, plant toppling.",
                        prevention: "Treat suckers with Chlorpyriphos."
                    }
                }
            },
            "Tirupattur": {

                rainfall: 880,
                crops: {
                    lowTemp: {
                        soil: "Red Sandy Loam",
                        range: "18°C - 25°C",
                        suitable: "Flowers, Vegetables",
                        why: "Ideal climate for high-quality flowers and vegetables.",
                        growth: "Nov - Mar.",
                        fertilizer: "For Marigold: 120:180:120 kg NPK/ha.",
                        irrigation: "Drip irrigation.",
                        disease: "Ragi Blast",
                        symptoms: "Spots on leaves and neck, yield loss.",
                        prevention: "Avoid water stress, spray Edifenphos."
                    },
                    mediumTemp: {
                        soil: "Red Sandy Loam",
                        range: "25°C - 32°C",
                        suitable: "Tomato, Onion, Groundnut",
                        why: "Rainfall helps in transplanting and establishment.",
                        growth: "Sep - Dec.",
                        fertilizer: "For Onion: 120:60:60 kg NPK/ha.",
                        irrigation: "Supplemental drip irrigation.",
                        disease: "Tomato Damping Off",
                        symptoms: "Seedling collapse at soil level.",
                        prevention: "Use treated seeds, ensure drainage."
                    },
                    highTemp: {
                        soil: "Red Sandy Loam",
                        range: "32°C - 40°C",
                        suitable: "Mango, Tomato, Ragi",
                        why: "Mango major horticultural crop. Ragi drought-resistant.",
                        growth: "Mango harvest (Apr-Jun). Ragi: Apr - Jul.",
                        fertilizer: "For Mango: 900:250:900 g NPK/tree/year.",
                        irrigation: "Drip irrigation for mango and tomato.",
                        disease: "Mango Stone Weevil",
                        symptoms: "Grubs inside seed.",
                        prevention: "Collect and destroy fallen fruits."
                    }
                }
            },
            "Tiruppur": {

                rainfall: 700,
                crops: {
                    lowTemp: {
                        soil: "Black, Red Sandy, Clay Loam",
                        range: "18°C - 25°C",
                        suitable: "Banana, Turmeric, Coconut",
                        why: "Mild winter supports fruit and rhizome development.",
                        growth: "Year-round.",
                        fertilizer: "For Banana: 200:100:300 g NPK/plant.",
                        irrigation: "Regular drip irrigation.",
                        disease: "Banana Rhizome Weevil",
                        symptoms: "Tunnels in rhizome, reduced growth.",
                        prevention: "Treat rhizomes with insecticide before planting."
                    },
                    mediumTemp: {
                        soil: "Black, Red Sandy, Clay Loam",
                        range: "25°C - 32°C",
                        suitable: "Tapioca, Maize, Pulses",
                        why: "South-West Monsoon supports these crops.",
                        growth: "Jun - Dec (Tapioca).",
                        fertilizer: "For Tapioca: 100:100:150 kg NPK/ha.",
                        irrigation: "Largely rain-fed.",
                        disease: "Tapioca Scale Insect",
                        symptoms: "Scales on stems, sooty mold.",
                        prevention: "Prune and burn infested parts."
                    },
                    highTemp: {
                        soil: "Black, Red Sandy, Clay Loam",
                        range: "32°C - 40°C",
                        suitable: "Cotton, Tapioca",
                        why: "Black soil ideal for cotton. Tapioca hardy crop.",
                        growth: "Cotton: Apr - Aug.",
                        fertilizer: "For Cotton: 80:40:40 kg NPK/ha.",
                        irrigation: "Drip irrigation crucial.",
                        disease: "Cotton Root Rot",
                        symptoms: "Wilting, root decay.",
                        prevention: "Practice long-term crop rotation."
                    }
                }
            },
            "Tiruvallur": {

                rainfall: 1100,
                crops: {
                    lowTemp: {
                        soil: "Coastal Alluvial, Red Sandy, Clay",
                        range: "18°C - 25°C",
                        suitable: "Flowers, Vegetables",
                        why: "Cool weather excellent for flower quality and vegetables.",
                        growth: "Nov - Mar.",
                        fertilizer: "For Jasmine: 120:180:120 kg NPK/ha.",
                        irrigation: "Drip irrigation.",
                        disease: "Groundnut Crown Rot",
                        symptoms: "Rotting stem at soil level.",
                        prevention: "Treat seeds with Thiram."
                    },
                    mediumTemp: {
                        soil: "Coastal Alluvial, Red Sandy, Clay",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Groundnut",
                        why: "Primary season in alluvial plains.",
                        growth: "Samba Paddy: Aug - Jan.",
                        fertilizer: "For Paddy: 120:50:50 kg NPK/ha.",
                        irrigation: "Rain-fed and tank irrigation.",
                        disease: "Rice Swarming Caterpillar",
                        symptoms: "Defoliation, skeltonization of leaves.",
                        prevention: "Set up light traps, spray Quinalphos."
                    },
                    highTemp: {
                        soil: "Coastal Alluvial, Red Sandy, Clay",
                        range: "32°C - 40°C",
                        suitable: "Mango, Guava, Cashew",
                        why: "Heat-tolerant fruit trees.",
                        growth: "Mango harvest (Apr-Jun).",
                        fertilizer: "For Mango: 900:250:900 g NPK/tree/year.",
                        irrigation: "Drip irrigation for orchards.",
                        disease: "Mango Fruit Fly",
                        symptoms: "Maggots in fruits.",
                        prevention: "Use Methyl Eugenol traps."
                    }
                }
            },
            "Tiruvannamalai": {

                rainfall: 1000,
                crops: {
                    lowTemp: {
                        soil: "Red Loam, Sandy",
                        range: "18°C - 25°C",
                        suitable: "Vegetables, Flowers, Pulses",
                        why: "Cool weather ideal for quality produce.",
                        growth: "Nov - Feb.",
                        fertilizer: "Balanced NPK with micronutrients.",
                        irrigation: "Drip irrigation for water efficiency.",
                        disease: "Mango Anthracnose",
                        symptoms: "Black spots on fruits and leaves.",
                        prevention: "Spray Copper Oxychloride 50% WP."
                    },
                    mediumTemp: {
                        soil: "Red Loam, Sandy",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Sugarcane, Sorghum",
                        why: "Main season utilizing NE monsoon.",
                        growth: "Oct - Jan.",
                        fertilizer: "For Paddy: 120:50:50 kg NPK/ha.",
                        irrigation: "Rain-fed with supplemental irrigation.",
                        disease: "Rice Case Worm",
                        symptoms: "Leaves cut and folded into cases.",
                        prevention: "Drain water temporarily, spray Chlorpyriphos."
                    },
                    highTemp: {
                        soil: "Red Loam, Sandy",
                        range: "32°C - 40°C",
                        suitable: "Groundnut, Pulses, Mango",
                        why: "Drought-tolerant crops withstand summer heat.",
                        growth: "Apr - Jul.",
                        fertilizer: "For Groundnut: 20:60:40 kg NPK/ha + Gypsum.",
                        irrigation: "Drip irrigation with water conservation.",
                        disease: "Leaf Miner in Groundnut",
                        symptoms: "Serpentine mines on leaves.",
                        prevention: "Spray Monocrotophos 36% SL."
                    }
                }
            },
            "Tiruvarur": {

                rainfall: 1150,
                crops: {
                    lowTemp: {
                        soil: "Deltaic Alluvial, Clay",
                        range: "18°C - 25°C",
                        suitable: "Banana, Coconut, Betel Vine",
                        why: "High water table supports perennial crops.",
                        growth: "Year-round.",
                        fertilizer: "For Banana: 200:100:300 g NPK/plant.",
                        irrigation: "Regular irrigation essential.",
                        disease: "Sugarcane Pokkah Boeng",
                        symptoms: "Malformed leaves, stem twisting.",
                        prevention: "Remove diseased tops, spray Carbendazim."
                    },
                    mediumTemp: {
                        soil: "Deltaic Alluvial, Clay",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Sugarcane",
                        why: "Heart of Cauvery delta, ideal for paddy.",
                        growth: "Samba Paddy: Aug - Jan.",
                        fertilizer: "For Paddy: 120:50:50 kg NPK/ha.",
                        irrigation: "Canal irrigation and rain-fed.",
                        disease: "Rice False Smut",
                        symptoms: "Orange-black spore balls in grains.",
                        prevention: "Spray Propiconazole at boot leaf stage."
                    },
                    highTemp: {
                        soil: "Deltaic Alluvial, Clay",
                        range: "32°C - 40°C",
                        suitable: "Black Gram, Green Gram, Gingelly",
                        why: "Short-duration crops using residual moisture.",
                        growth: "Mar - Jun.",
                        fertilizer: "For Pulses: 25:50:25 kg NPK/ha + Rhizobium.",
                        irrigation: "2-3 light irrigations.",
                        disease: "Powdery Mildew in Pulses",
                        symptoms: "White powdery growth on leaves.",
                        prevention: "Spray Wettable Sulfur 80% WP."
                    }
                }
            },
            "Vellore": {

                rainfall: 1000,
                crops: {
                    lowTemp: {
                        soil: "Red Sandy, Clay Loam",
                        range: "18°C - 25°C",
                        suitable: "Flowers, Vegetables, Turmeric",
                        why: "Ideal climate for quality produce.",
                        growth: "Nov - Mar.",
                        fertilizer: "For Flowers: 120:180:120 kg NPK/ha.",
                        irrigation: "Drip irrigation recommended.",
                        disease: "Mango Leaf Webber",
                        symptoms: "Webbing and feeding on leaves.",
                        prevention: "Prune affected leaves, spray Carbaryl."
                    },
                    mediumTemp: {
                        soil: "Red Sandy, Clay Loam",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Sugarcane, Maize",
                        why: "Main season utilizing monsoon rains.",
                        growth: "Oct - Jan.",
                        fertilizer: "For Paddy: 120:50:50 kg NPK/ha.",
                        irrigation: "Tank and canal irrigation.",
                        disease: "Sugarcane Termites",
                        symptoms: "Wilting, root damage.",
                        prevention: "Treat soil with Chlorpyriphos."
                    },
                    highTemp: {
                        soil: "Red Sandy, Clay Loam",
                        range: "32°C - 40°C",
                        suitable: "Mango, Groundnut, Pulses",
                        why: "Drought-tolerant crops suited for summer.",
                        growth: "Apr - Jul.",
                        fertilizer: "For Mango: 900:250:900 g NPK/tree/year.",
                        irrigation: "Drip irrigation crucial.",
                        disease: "Rice Gundhi Bug",
                        symptoms: "Discolored, chaffy grains.",
                        prevention: "Dust Methyl Parathion in field borders."
                    }
                }
            },
            "Viluppuram": {

                rainfall: 1050,
                crops: {
                    lowTemp: {
                        soil: "Red Loam, Coastal Alluvial",
                        range: "18°C - 25°C",
                        suitable: "Vegetables, Pulses, Flowers",
                        why: "Residual moisture supports winter crops.",
                        growth: "Nov - Feb.",
                        fertilizer: "Balanced NPK for vegetables.",
                        irrigation: "Light irrigation as needed.",
                        disease: "Sugarcane Mosaic",
                        symptoms: "Yellow-green mosaic pattern on leaves.",
                        prevention: "Use disease-free setts."
                    },
                    mediumTemp: {
                        soil: "Red Loam, Coastal Alluvial",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Groundnut, Sugarcane",
                        why: "Main cropping season with good rainfall.",
                        growth: "Oct - Jan.",
                        fertilizer: "For Paddy: 120:50:50 kg NPK/ha.",
                        irrigation: "Rain-fed with supplemental irrigation.",
                        disease: "Rice Neck Blast",
                        symptoms: "Neck rot, white ear heads.",
                        prevention: "Avoid excess nitrogen, spray Tricyclazole."
                    },
                    highTemp: {
                        soil: "Red Loam, Coastal Alluvial",
                        range: "32°C - 40°C",
                        suitable: "Cashew, Mango, Pulses",
                        why: "Heat-tolerant crops for dry season.",
                        growth: "Year-round for orchards.",
                        fertilizer: "For Cashew: 500:125:125 g NPK/tree.",
                        irrigation: "Life-saving irrigation for orchards.",
                        disease: "Fruit Rot in Mango",
                        symptoms: "Rotting of fruits.",
                        prevention: "Spray Carbendazim during fruit development."
                    }
                }
            },
            "Virudhunagar": {

                rainfall: 830,
                crops: {
                    lowTemp: {
                        soil: "Black, Red Sandy, Clay",
                        range: "18°C - 25°C",
                        suitable: "Banana, Guava, Onion",
                        why: "Mild winter for fruit development.",
                        growth: "Nov - Feb.",
                        fertilizer: "For Banana: 200:100:300 g NPK/plant.",
                        irrigation: "Regular irrigation needed.",
                        disease: "Cotton Leaf Spot",
                        symptoms: "Circular spots on leaves.",
                        prevention: "Spray Copper-based fungicide."
                    },
                    mediumTemp: {
                        soil: "Black, Red Sandy, Clay",
                        range: "25°C - 32°C",
                        suitable: "Paddy, Millet, Groundnut",
                        why: "Main season utilizing monsoon.",
                        growth: "Oct - Jan.",
                        fertilizer: "For Paddy: 120:50:50 kg NPK/ha.",
                        irrigation: "Rain-fed with supplemental irrigation.",
                        disease: "Rice Leaf Folder",
                        symptoms: "Leaves folded and fed upon.",
                        prevention: "Spray Cartap Hydrochloride."
                    },
                    highTemp: {
                        soil: "Black, Red Sandy, Clay",
                        range: "32°C - 40°C",
                        suitable: "Pearl Millet, Pulses, Cotton",
                        why: "Drought-resistant crops essential for dry summer.",
                        growth: "Apr - Jul.",
                        fertilizer: "Low dose; 40:30:30 kg NPK/ha for millets.",
                        irrigation: "Life-saving irrigation through drip system.",
                        disease: "Millet Downy Mildew",
                        symptoms: "Yellowing leaves, white fungal growth underside.",
                        prevention: "Treat seeds with Metalaxyl."
                    }
                }
            }
        };

        // DOM Elements
        const searchBtn = document.getElementById('searchBtn');
        const cityInput = document.getElementById('cityInput');
        const weatherResult = document.getElementById('weatherResult');
        const loading = document.getElementById('loading');
        const errorBox = document.getElementById('error');
        const cityNameEl = document.getElementById('cityName');
        const temperatureEl = document.getElementById('temperature');
        const descriptionEl = document.getElementById('description');
        const humidityEl = document.getElementById('humidity');
        const windEl = document.getElementById('wind');
        const pressureEl = document.getElementById('pressure');
        const cropsList = document.getElementById('cropsList');
        const diseasesList = document.getElementById('diseasesList');
        const translateBtn = document.getElementById('translateBtn');

        // API Key
        const apiKey = "e9ca91262464df8ffd1c4d12b45dda27";

        // Chart variable
        let tempChart;

        // Search button event listener
        searchBtn.addEventListener('click', () => {
            const city = cityInput.value.trim();
            if (city) {
                getWeatherData(city);
            } else {
                showError("Please enter a city or district name");
            }
        });

        // Enter key event for input
        cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchBtn.click();
            }
        });

        // Translate button event listener
        translateBtn.addEventListener('click', () => {
            // Simple translation simulation
            alert("Translation feature would be implemented with a translation API");
        });

        // Get weather data from OpenWeatherMap
        async function getWeatherData(city) {
            showLoading();
            hideError();
            hideWeatherResult();

            try {
                // Get coordinates first
                const geoRes = await fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${apiKey}`);
                const geoData = await geoRes.json();

                if (!geoData.length) {
                    throw new Error("City not found. Please check the spelling.");
                }

                const { lat, lon, name, country } = geoData[0];

                // Get current weather
                const weatherRes = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`);
                const weatherData = await weatherRes.json();

                // Get forecast data
                const forecastRes = await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`);
                const forecastData = await forecastRes.json();

                // Process and display data
                displayWeatherData(name, country, weatherData);
                displayForecastChart(forecastData);
                displayCropRecommendations(name, weatherData);

                hideLoading();
                showWeatherResult();
            } catch (error) {
                hideLoading();
                showError(error.message);
            }
        }

        // Display weather data
        function displayWeatherData(city, country, data) {
            cityNameEl.textContent = `${city}, ${country}`;
            temperatureEl.textContent = `${Math.round(data.main.temp)}°C (Feels like ${Math.round(data.main.feels_like)}°C)`;
            descriptionEl.textContent = data.weather[0].description.charAt(0).toUpperCase() + data.weather[0].description.slice(1);
            humidityEl.textContent = `${data.main.humidity}%`;
            windEl.textContent = `${data.wind.speed} m/s`;
            pressureEl.textContent = `${data.main.pressure} hPa`;
        }

        // Display forecast chart
        function displayForecastChart(forecastData) {
            const ctx = document.getElementById('tempChart').getContext('2d');

            // Process forecast data for chart
            const labels = [];
            const temps = [];

            // Get data for next 7 days (3-hour intervals, so we'll sample one per day)
            for (let i = 0; i < forecastData.list.length; i += 8) {
                const forecast = forecastData.list[i];
                const date = new Date(forecast.dt * 1000);
                labels.push(date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }));
                temps.push(Math.round(forecast.main.temp));
            }

            // Destroy previous chart if exists
            if (tempChart) {
                tempChart.destroy();
            }

            // Create new chart
            tempChart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Temperature (°C)',
                        data: temps,
                        borderColor: '#4caf50',
                        backgroundColor: 'rgba(76, 175, 80, 0.1)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4
                    }]
                },
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            display: false
                        },
                        title: {
                            display: true,
                            text: '7-Day Temperature Forecast'
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: false,
                            title: {
                                display: true,
                                text: 'Temperature (°C)'
                            }
                        }
                    }
                }
            });
        }

        // Display crop recommendations based on district and temperature
        function displayCropRecommendations(district, weatherData) {
            const temp = weatherData.main.temp;
            let tempCategory;

            if (temp < 25) {
                tempCategory = 'lowTemp';
            } else if (temp >= 25 && temp <= 32) {
                tempCategory = 'mediumTemp';
            } else {
                tempCategory = 'highTemp';
            }

            // Check if we have data for this district
            const districtInfo = districtData[district];

            if (!districtInfo) {
                // Use default recommendations if district not found
                displayDefaultCrops(tempCategory);
                return;
            }

            const cropInfo = districtInfo.crops[tempCategory];

            // Clear previous content
            cropsList.innerHTML = '';
            diseasesList.innerHTML = '';

            // Display crop information
            const cropItem = document.createElement('div');
            cropItem.className = 'crop-item';
            cropItem.innerHTML = `
                <h4>${cropInfo.suitable}</h4>
                <p><strong> Soil Type:</strong> ${cropInfo.soil}</p>
                <p><strong>Temperature Range:</strong> ${cropInfo.range}</p>
                <p><strong>Why suitable:</strong> ${cropInfo.why}</p>
                <div class="crop-details">
                    <p><strong>Growth Period:</strong> ${cropInfo.growth}</p>
                    <p><strong>Fertilizer Recommendation:</strong> ${cropInfo.fertilizer}</p>
                    <p><strong>Irrigation Advice:</strong> ${cropInfo.irrigation}</p>
                </div>
            `;
            cropsList.appendChild(cropItem);

            // Display disease information
            const diseaseItem = document.createElement('div');
            diseaseItem.className = 'disease-item';
            diseaseItem.innerHTML = `
                <h4>${cropInfo.disease}</h4>
                <p><strong>Symptoms:</strong> ${cropInfo.symptoms}</p>
                <p><strong>Prevention:</strong> ${cropInfo.prevention}</p>
            `;
            diseasesList.appendChild(diseaseItem);
        }

        // Display default crops if district data is not available
        function displayDefaultCrops(tempCategory) {
            let crops, diseases;

            if (tempCategory === 'lowTemp') {
                crops = {
                    suitable: "Wheat, Barley, Mustard",
                    range: "Below 25°C",
                    why: "Cool temperatures are ideal for these winter crops",
                    growth: "Nov - Mar",
                    fertilizer: "Balanced NPK with emphasis on phosphorus",
                    irrigation: "2-3 irrigations at critical growth stages"
                };
                diseases = {
                    name: "Wheat Rust",
                    symptoms: "Orange-yellow pustules on leaves and stems",
                    prevention: "Use resistant varieties and timely fungicide application"
                };
            } else if (tempCategory === 'mediumTemp') {
                crops = {
                    suitable: "Rice, Maize, Soybean",
                    range: "25°C - 32°C",
                    why: "Moderate temperatures with adequate rainfall support these crops",
                    growth: "Jun - Oct",
                    fertilizer: "Nitrogen-rich fertilizers with micronutrients",
                    irrigation: "Regular irrigation maintaining soil moisture"
                };
                diseases = {
                    name: "Rice Blast",
                    symptoms: "Diamond-shaped lesions on leaves, neck rot",
                    prevention: "Use resistant varieties, avoid excess nitrogen"
                };
            } else {
                crops = {
                    suitable: "Sorghum, Pearl Millet, Cotton",
                    range: "Above 32°C",
                    why: "Heat-tolerant crops that can withstand high temperatures",
                    growth: "Mar - Jul",
                    fertilizer: "Low nitrogen, balanced phosphorus and potassium",
                    irrigation: "Water conservation techniques, drip irrigation"
                };
                diseases = {
                    name: "Cotton Bollworm",
                    symptoms: "Holes in flower buds and bolls",
                    prevention: "Use pheromone traps and biological control agents"
                };
            }

            // Clear previous content
            cropsList.innerHTML = '';
            diseasesList.innerHTML = '';

            // Display crop information
            const cropItem = document.createElement('div');
            cropItem.className = 'crop-item';
            cropItem.innerHTML = `
                <h4>${crops.suitable}</h4>
                <p><strong>Temperature Range:</strong> ${crops.range}</p>
                <p><strong>Why suitable:</strong> ${crops.why}</p>
                <div class="crop-details">
                    <p><strong>Growth Period:</strong> ${crops.growth}</p>
                    <p><strong>Fertilizer Recommendation:</strong> ${crops.fertilizer}</p>
                    <p><strong>Irrigation Advice:</strong> ${crops.irrigation}</p>
                </div>
            `;
            cropsList.appendChild(cropItem);

            // Display disease information
            const diseaseItem = document.createElement('div');
            diseaseItem.className = 'disease-item';
            diseaseItem.innerHTML = `
                <h4>${diseases.name}</h4>
                <p><strong>Symptoms:</strong> ${diseases.symptoms}</p>
                <p><strong>Prevention:</strong> ${diseases.prevention}</p>
            `;
            diseasesList.appendChild(diseaseItem);
        }

        // Utility functions for showing/hiding elements
        function showLoading() {
            loading.classList.remove('hidden');
        }

        function hideLoading() {
            loading.classList.add('hidden');
        }

        function showError(message) {
            errorBox.textContent = message;
            errorBox.classList.remove('hidden');
        }

        function hideError() {
            errorBox.classList.add('hidden');
        }

        function showWeatherResult() {
            weatherResult.classList.remove('hidden');
        }

        function hideWeatherResult() {
            weatherResult.classList.add('hidden');
        }
    </script>
</body>

</html>