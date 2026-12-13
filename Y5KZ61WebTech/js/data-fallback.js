const fallbackCatalog = {
    "schemaVersion": 1,
    "currency": "HUF",
    "priceType": "reference",
    "categories": [
        {
            "id": "cpu",
            "name": "Processzor",
            "products": [
                {
                    "id": "cpu-01",
                    "name": "Intel Core i3-12100",
                    "manufacturer": "Intel",
                    "price": 42690,
                    "specifications": {
                        "socket": "LGA1700",
                        "cores": 4,
                        "threads": 8,
                        "boostGHz": 4.3,
                        "integratedGraphics": "Intel UHD Graphics 730",
                        "includedCooler": "Intel Laminar RM1",
                        "model": "BX8071512100"
                    },
                    "source": "https://www.intel.com/content/www/us/en/products/sku/134584/intel-core-i312100-processor-12m-cache-up-to-4-30-ghz/specifications.html",
                    "priceSource": "https://www.arukereso.hu/processzor-c3139/intel/core-i3-12100-4-core-3-3ghz-lga1700-box-bx8071512100-p755553591/"
                },
                {
                    "id": "cpu-02",
                    "name": "Intel Core i5-12400F",
                    "manufacturer": "Intel",
                    "price": 49399,
                    "specifications": {
                        "socket": "LGA1700",
                        "cores": 6,
                        "threads": 12,
                        "boostGHz": 4.4,
                        "integratedGraphics": "Nincs",
                        "includedCooler": "Intel Laminar RM1",
                        "model": "BX8071512400F"
                    },
                    "source": "https://www.intel.com/content/www/us/en/products/sku/134587/intel-core-i512400f-processor-18m-cache-up-to-4-40-ghz/specifications.html",
                    "priceSource": "https://www.arukereso.hu/processzor-c3139/intel/core-i5-12400f-6-core-2-5ghz-lga1700-box-bx8071512400f-p755226858/"
                },
                {
                    "id": "cpu-03",
                    "name": "AMD Ryzen 7 7800X3D",
                    "manufacturer": "AMD",
                    "price": 120853,
                    "specifications": {
                        "socket": "AM5",
                        "cores": 8,
                        "threads": 16,
                        "boostGHz": 5.0,
                        "integratedGraphics": "AMD Radeon Graphics",
                        "includedCooler": null,
                        "model": "100-100000910WOF"
                    },
                    "source": "https://www.amd.com/en/products/processors/desktops/ryzen/7000-series/amd-ryzen-7-7800X3d.html",
                    "priceSource": "https://www.arukereso.hu/processzor-c3139/amd/ryzen-7-7800x3d-8-core-4-2ghz-am5-box-100-100000910wof-p948235329/"
                },
                {
                    "id": "cpu-04",
                    "name": "AMD Ryzen 9 7900",
                    "manufacturer": "AMD",
                    "price": 125385,
                    "specifications": {
                        "socket": "AM5",
                        "cores": 12,
                        "threads": 24,
                        "boostGHz": 5.4,
                        "integratedGraphics": "AMD Radeon Graphics",
                        "includedCooler": "AMD Wraith Prism",
                        "model": "100-100000590BOX"
                    },
                    "source": "https://www.amd.com/en/products/processors/desktops/ryzen/7000-series/amd-ryzen-9-7900.html",
                    "priceSource": "https://www.arukereso.hu/processzor-c3139/amd/ryzen-9-7900-12-core-3-7ghz-am5-box-100-100000590box-p910142451/"
                }
            ]
        },
        {
            "id": "gpu",
            "name": "Videókártya",
            "products": [
                {
                    "id": "gpu-01",
                    "name": "MSI GeForce RTX 5060 VENTUS 2X OC 8 GB",
                    "manufacturer": "MSI",
                    "price": 186200,
                    "specifications": {
                        "vramGB": 8,
                        "memoryType": "GDDR7",
                        "lengthMm": 197,
                        "recommendedPsuW": 550
                    },
                    "source": "https://www.msi.com/Graphics-Card/GeForce-RTX-5060-8G-VENTUS-2X-OC/Specification",
                    "priceSource": "https://www.arukereso.hu/videokartya-c3142/msi/geforce-rtx-5060-ventus-2x-oc-8gb-gddr7-128bit-g5060-8v2c-p1200121384/"
                },
                {
                    "id": "gpu-02",
                    "name": "MSI GeForce RTX 5070 Ti VENTUS 3X OC 16 GB",
                    "manufacturer": "MSI",
                    "price": 564100,
                    "specifications": {
                        "vramGB": 16,
                        "memoryType": "GDDR7",
                        "lengthMm": 303,
                        "recommendedPsuW": 750
                    },
                    "source": "https://www.msi.com/Graphics-Card/GeForce-RTX-5070-Ti-16G-VENTUS-3X-OC/Specification",
                    "priceSource": "https://www.arukereso.hu/videokartya-c3142/msi/geforce-rtx-5070-ti-ventus-3x-oc-16gb-gddr7-256bit-p1178125444/"
                },
                {
                    "id": "gpu-03",
                    "name": "ASUS Dual GeForce RTX 5060 Ti OC 16 GB",
                    "manufacturer": "ASUS",
                    "price": 299999,
                    "specifications": {
                        "vramGB": 16,
                        "memoryType": "GDDR7",
                        "lengthMm": 229,
                        "recommendedPsuW": 550
                    },
                    "source": "https://www.asus.com/hu/motherboards-components/graphics-cards/dual/dual-rtx5060ti-o16g/techspec/",
                    "priceSource": "https://www.arukereso.hu/videokartya-c3142/asus/geforce-rtx-5060-ti-dual-oc-16gb-gddr7-128bit-dual-rtx5060ti-o16g-90yv0mh0-m0na00-p1192027489/"
                },
                {
                    "id": "gpu-04",
                    "name": "SAPPHIRE PULSE Radeon RX 9070 XT 16 GB",
                    "manufacturer": "SAPPHIRE",
                    "price": 388140,
                    "specifications": {
                        "vramGB": 16,
                        "memoryType": "GDDR6",
                        "lengthMm": 320,
                        "recommendedPsuW": 750
                    },
                    "source": "https://www.sapphiretech.com/en/consumer/pulse-radeon-rx-9070-xt-16g-gddr6",
                    "priceSource": "https://www.arukereso.hu/videokartya-c3142/sapphire/radeon-rx-9070-xt-pulse-16gb-gddr6-256bit-11348-03-20g-p1182783748/"
                }
            ]
        },
        {
            "id": "motherboard",
            "name": "Alaplap",
            "products": [
                {
                    "id": "motherboard-01",
                    "name": "MSI PRO H610M-E DDR4",
                    "manufacturer": "MSI",
                    "price": 23390,
                    "specifications": {
                        "socket": "LGA1700",
                        "chipset": "H610",
                        "memoryType": "DDR4",
                        "formFactor": "microATX"
                    },
                    "source": "https://www.msi.com/Motherboard/PRO-H610M-E-DDR4/Specification",
                    "priceSource": "https://www.arukereso.hu/alaplap-c3128/msi/pro-h610m-e-ddr4-p923286162/"
                },
                {
                    "id": "motherboard-02",
                    "name": "MSI PRO B760M-P DDR4",
                    "manufacturer": "MSI",
                    "price": 35223,
                    "specifications": {
                        "socket": "LGA1700",
                        "chipset": "B760",
                        "memoryType": "DDR4",
                        "formFactor": "microATX"
                    },
                    "source": "https://www.msi.com/Motherboard/PRO-B760M-P-DDR4/Specification",
                    "priceSource": "https://www.arukereso.hu/alaplap-c3128/msi/pro-b760m-p-ddr4-p908931549/"
                },
                {
                    "id": "motherboard-03",
                    "name": "ASRock B650 Pro RS",
                    "manufacturer": "ASRock",
                    "price": 50490,
                    "specifications": {
                        "socket": "AM5",
                        "chipset": "B650",
                        "memoryType": "DDR5",
                        "formFactor": "ATX"
                    },
                    "source": "https://www.asrock.com/MB/AMD/B650%20Pro%20RS/index.asp",
                    "priceSource": "https://www.arukereso.hu/alaplap-c3128/asrock/b650-pro-rs-p871262973/"
                },
                {
                    "id": "motherboard-04",
                    "name": "MSI B850 GAMING PLUS WIFI",
                    "manufacturer": "MSI",
                    "price": 75990,
                    "specifications": {
                        "socket": "AM5",
                        "chipset": "B850",
                        "memoryType": "DDR5",
                        "formFactor": "ATX"
                    },
                    "source": "https://www.msi.com/Motherboard/B850-GAMING-PLUS-WIFI/Specification",
                    "priceSource": "https://www.arukereso.hu/alaplap-c3128/msi/b850-gaming-plus-wifi-p1169266279/"
                }
            ]
        },
        {
            "id": "ram",
            "name": "Memória",
            "products": [
                {
                    "id": "ram-01",
                    "name": "Kingston FURY Beast 16 GB DDR4-3200",
                    "manufacturer": "Kingston",
                    "price": 63990,
                    "specifications": {
                        "model": "KF432C16BBK2/16",
                        "memoryType": "DDR4",
                        "capacityGB": 16,
                        "modules": 2,
                        "speedMTs": 3200
                    },
                    "source": "https://www.kingston.com/en/memory/search?partid=KF432C16BBK2%2F16",
                    "priceSource": "https://www.arukereso.hu/memoria-modul-c3577/kingston/fury-beast-16gb-2x8gb-ddr4-3200mhz-kf432c16bbk2-16-p686674797/"
                },
                {
                    "id": "ram-02",
                    "name": "G.SKILL Aegis 32 GB DDR4-3200",
                    "manufacturer": "G.SKILL",
                    "price": 95990,
                    "specifications": {
                        "model": "F4-3200C16D-32GIS",
                        "memoryType": "DDR4",
                        "capacityGB": 32,
                        "modules": 2,
                        "speedMTs": 3200
                    },
                    "source": "https://www.gskill.com/specification/165/185/1567584227/F4-3200C16D-32GIS-Specification",
                    "priceSource": "https://www.arukereso.hu/memoria-modul-c3577/g-skill/aegis-32gb-2x16gb-ddr4-3200mhz-f4-3200c16d-32gis-p505099309/"
                },
                {
                    "id": "ram-03",
                    "name": "Kingston FURY Beast 32 GB DDR5-6000 CL36",
                    "manufacturer": "Kingston",
                    "price": 247490,
                    "specifications": {
                        "model": "KF560C36BBE2K2-32",
                        "memoryType": "DDR5",
                        "capacityGB": 32,
                        "modules": 2,
                        "speedMTs": 6000
                    },
                    "source": "https://www.kingston.com/unitedkingdom/en/memory/search?partId=KF560C36BBE2K2-32",
                    "priceSource": "https://www.arukereso.hu/memoria-modul-c3577/kingston/fury-beast-32gb-2x16gb-ddr5-6000mhz-kf560c36bbe2k2-32-p1117110424/"
                },
                {
                    "id": "ram-04",
                    "name": "Kingston FURY Beast 64 GB DDR5-6000 CL36",
                    "manufacturer": "Kingston",
                    "price": 499990,
                    "specifications": {
                        "model": "KF560C36BBEK2-64",
                        "memoryType": "DDR5",
                        "capacityGB": 64,
                        "modules": 2,
                        "speedMTs": 6000
                    },
                    "source": "https://www.kingston.com/unitedkingdom/en/memory/search?partid=KF560C36BBEK2-64",
                    "priceSource": "https://www.arukereso.hu/memoria-modul-c3577/kingston/fury-beast-64gb-2x32gb-ddr5-6000mhz-kf560c36bbek2-64-p912129993/"
                }
            ]
        },
        {
            "id": "storage",
            "name": "Háttértár",
            "products": [
                {
                    "id": "storage-01",
                    "name": "Kingston NV3 500 GB",
                    "manufacturer": "Kingston",
                    "price": 31990,
                    "specifications": {
                        "capacityGB": 500,
                        "interface": "PCIe 4.0 x4 / NVMe",
                        "formFactor": "M.2 2280"
                    },
                    "source": "https://www.kingston.com/en/memory/search?partid=SNV3S%2F500G",
                    "priceSource": "https://belso-ssd-meghajto.arukereso.hu/kingston/nv3-500gb-snv3s-500g-p1113649231/"
                },
                {
                    "id": "storage-02",
                    "name": "Kingston NV3 1 TB",
                    "manufacturer": "Kingston",
                    "price": 53700,
                    "specifications": {
                        "capacityGB": 1000,
                        "interface": "PCIe 4.0 x4 / NVMe",
                        "formFactor": "M.2 2280"
                    },
                    "source": "https://www.kingston.com/en/ssd/nv3-nvme-pcie-ssd",
                    "priceSource": "https://belso-ssd-meghajto.arukereso.hu/kingston/nv3-1tb-snv3s-1000g-p1113649237/"
                },
                {
                    "id": "storage-03",
                    "name": "Samsung 990 EVO Plus 2 TB",
                    "manufacturer": "Samsung",
                    "price": 127990,
                    "specifications": {
                        "capacityGB": 2000,
                        "interface": "PCIe 4.0 x4 / 5.0 x2 NVMe",
                        "formFactor": "M.2 2280"
                    },
                    "source": "https://www.samsung.com/hu/memory-storage/nvme-ssd/990-evo-plus-2tb-nvme-pcie-gen-4-mz-v9s2t0bw/",
                    "priceSource": "https://belso-ssd-meghajto.arukereso.hu/samsung/990-evo-plus-2tb-mz-v9s2t0bw-p1138273609/"
                },
                {
                    "id": "storage-04",
                    "name": "Kingston KC3000 2 TB",
                    "manufacturer": "Kingston",
                    "price": 146000,
                    "specifications": {
                        "model": "SKC3000D/2048G",
                        "capacityGB": 2048,
                        "interface": "PCIe 4.0 x4 / NVMe",
                        "formFactor": "M.2 2280"
                    },
                    "source": "https://www.kingston.com/en/ssd/kc3000-nvme-m2-solid-state-drive",
                    "priceSource": "https://belso-ssd-meghajto.arukereso.hu/kingston/kc3000-2tb-m-2-pcie-nvme-skc3000d-2048g-p728740752/"
                }
            ]
        },
        {
            "id": "psu",
            "name": "Tápegység",
            "products": [
                {
                    "id": "psu-01",
                    "name": "Corsair CX550",
                    "manufacturer": "Corsair",
                    "price": 21140,
                    "specifications": {
                        "powerW": 550,
                        "formFactor": "ATX",
                        "efficiency": "80 PLUS Bronze"
                    },
                    "source": "https://www.corsair.com/eu/en/p/psu/cp-9020277-eu/cx-series-cx550-550-watt-80-plus-bronze-atx-power-supply-eu-cp-9020277-eu",
                    "priceSource": "https://www.arukereso.hu/tapegyseg-c3158/corsair/cx550-550w-80-plus-bronze-cp-9020277-eu-p1019320963/"
                },
                {
                    "id": "psu-02",
                    "name": "Corsair RM650e",
                    "manufacturer": "Corsair",
                    "price": 31390,
                    "specifications": {
                        "powerW": 650,
                        "formFactor": "ATX",
                        "model": "CP-9020302-EU"
                    },
                    "source": "https://www.corsair.com/ww/cf/explorer/diy-builder/power-supply-units/corsair-rme-series-2025/",
                    "priceSource": "https://www.arukereso.hu/tapegyseg-c3158/corsair/rme-2025-rm650e-80-plus-gold-650w-cp-9020302-eu-p1174892680/"
                },
                {
                    "id": "psu-03",
                    "name": "Corsair RM750e",
                    "manufacturer": "Corsair",
                    "price": 40590,
                    "specifications": {
                        "powerW": 750,
                        "formFactor": "ATX",
                        "model": "CP-9020295-EU"
                    },
                    "source": "https://www.corsair.com/ww/cf/explorer/diy-builder/power-supply-units/corsair-rme-series-2025/",
                    "priceSource": "https://www.arukereso.hu/tapegyseg-c3158/corsair/rm750e-2025-750w-cp-9020295-eu-p1169253010/"
                },
                {
                    "id": "psu-04",
                    "name": "Corsair RM850e",
                    "manufacturer": "Corsair",
                    "price": 45990,
                    "specifications": {
                        "powerW": 850,
                        "formFactor": "ATX",
                        "model": "CP-9020296-EU"
                    },
                    "source": "https://www.corsair.com/ww/cf/explorer/diy-builder/power-supply-units/corsair-rme-series-2025/",
                    "priceSource": "https://www.arukereso.hu/tapegyseg-c3158/corsair/rm850e-2025-850w-cp-9020296-eu-p1169253019/"
                }
            ]
        },
        {
            "id": "case",
            "name": "Számítógépház",
            "products": [
                {
                    "id": "case-01",
                    "name": "Fractal Design Pop Mini Silent Black Solid",
                    "manufacturer": "Fractal Design",
                    "price": 29800,
                    "specifications": {
                        "supportedFormFactors": [
                            "microATX",
                            "Mini-ITX"
                        ]
                    },
                    "source": "https://www.fractal-design.com/products/cases/pop-series/pop-mini-silent/pop-mini-silent-black-solid/",
                    "priceSource": "https://www.arukereso.hu/szamitogep-haz-c3085/fractal-design/pop-mini-silent-fd-c-pos1m-01-p826319781/"
                },
                {
                    "id": "case-02",
                    "name": "Fractal Design Pop Air Black TG",
                    "manufacturer": "Fractal Design",
                    "price": 30490,
                    "specifications": {
                        "supportedFormFactors": [
                            "ATX",
                            "microATX",
                            "Mini-ITX"
                        ]
                    },
                    "source": "https://www.fractal-design.com/products/cases/pop-series/pop-air/pop-air-black-tg-clear-tint/",
                    "priceSource": "https://www.arukereso.hu/szamitogep-haz-c3085/fractal-design/pop-air-black-tg-clear-tint-fd-c-poa1a-02-p1175497054/"
                },
                {
                    "id": "case-03",
                    "name": "Fractal Design Meshify 3 Black TG Light",
                    "manufacturer": "Fractal Design",
                    "price": 52460,
                    "specifications": {
                        "supportedFormFactors": [
                            "ATX",
                            "microATX",
                            "Mini-ITX"
                        ]
                    },
                    "source": "https://www.fractal-design.com/products/cases/meshify-series/meshify-3/meshify-3-black-solid/",
                    "priceSource": "https://www.arukereso.hu/szamitogep-haz-c3085/fractal-design/meshify-3-black-tg-light-fd-c-mes3a-02-p1200102835/"
                },
                {
                    "id": "case-04",
                    "name": "Fractal Design North Charcoal Black Mesh",
                    "manufacturer": "Fractal Design",
                    "price": 58790,
                    "specifications": {
                        "supportedFormFactors": [
                            "ATX",
                            "microATX",
                            "Mini-ITX"
                        ]
                    },
                    "source": "https://www.fractal-design.com/products/cases/north-series/north/north-charcoal-black/",
                    "priceSource": "https://www.arukereso.hu/szamitogep-haz-c3085/fractal-design/north-charcoal-fd-c-nor1c-01-p900667929/"
                }
            ]
        },
        {
            "id": "cooler",
            "name": "Processzorhűtő",
            "products": [
                {
                    "id": "cooler-01",
                    "name": "ARCTIC Freezer 36",
                    "manufacturer": "ARCTIC",
                    "price": 7800,
                    "specifications": {
                        "coolingType": "Léghűtés",
                        "supportedSockets": [
                            "AM4",
                            "AM5",
                            "LGA1700"
                        ],
                        "heightMm": 159
                    },
                    "source": "https://www.arctic.de/en/Freezer-36",
                    "priceSource": "https://www.arukereso.hu/szamitogep-huto-c3094/arctic/freezer-36-acfre00121a-p1052339968/"
                },
                {
                    "id": "cooler-02",
                    "name": "Noctua NH-U12S",
                    "manufacturer": "Noctua",
                    "price": 22280,
                    "specifications": {
                        "coolingType": "Léghűtés",
                        "supportedSockets": [
                            "AM4",
                            "AM5",
                            "LGA1700"
                        ],
                        "heightMm": 158,
                        "model": "NH-U12S redux"
                    },
                    "source": "https://www.noctua.at/en/products/nh-u12s-redux/specifications",
                    "priceSource": "https://www.arukereso.hu/szamitogep-huto-c3094/noctua/nh-u12s-redux-p649803090/"
                },
                {
                    "id": "cooler-03",
                    "name": "Thermalright Peerless Assassin 120 SE BLACK",
                    "manufacturer": "Thermalright",
                    "price": 16990,
                    "specifications": {
                        "coolingType": "Léghűtés",
                        "supportedSockets": [
                            "AM4",
                            "AM5",
                            "LGA1700",
                            "LGA1851"
                        ],
                        "heightMm": 155
                    },
                    "source": "https://www.thermalright.com/product/peerless-assassin-120-se-black/",
                    "priceSource": "https://www.arukereso.hu/szamitogep-huto-c3094/thermalright/peerless-assassin-120-se-black-p1223227270/"
                },
                {
                    "id": "cooler-04",
                    "name": "ARCTIC Liquid Freezer III 240",
                    "manufacturer": "ARCTIC",
                    "price": 44830,
                    "specifications": {
                        "coolingType": "Vízhűtés",
                        "supportedSockets": [
                            "AM4",
                            "AM5",
                            "LGA1700"
                        ],
                        "radiatorMm": 240
                    },
                    "source": "https://support.arctic.de/liquid-freezer-iii-240/",
                    "priceSource": "https://www.arukereso.hu/szamitogep-huto-c3094/arctic/liquid-freezer-iii-240-acfre00134a-p1052338960/"
                }
            ]
        }
    ],
    "sourceCheckedAt": "2026-11-28",
    "priceCheckedAt": "2026-11-28"
};

const fallbackBuilds = {
    "schemaVersion": 1,
    "builds": [
        {
            "id": "office",
            "name": "Office",
            "description": "Böngészéshez, tanuláshoz és a mindennapi munkához.",
            "image": "assets/images/build-office.svg",
            "selectedParts": {
                "cpu": "cpu-01",
                "gpu": null,
                "motherboard": "motherboard-01",
                "ram": "ram-01",
                "storage": "storage-01",
                "psu": "psu-01",
                "case": "case-01",
                "cooler": null
            }
        },
        {
            "id": "gaming",
            "name": "1080p Gaming",
            "description": "Full HD játékhoz, 32 GB RAM-mal és 1 TB SSD-vel.",
            "image": "assets/images/build-gaming.svg",
            "selectedParts": {
                "cpu": "cpu-02",
                "gpu": "gpu-01",
                "motherboard": "motherboard-02",
                "ram": "ram-02",
                "storage": "storage-02",
                "psu": "psu-02",
                "case": "case-02",
                "cooler": "cooler-01"
            }
        },
        {
            "id": "performance",
            "name": "1440p Gaming",
            "description": "1440p játékhoz, magas grafikai beállításokkal, X3D processzorral és 16 GB VRAM-mal.",
            "image": "assets/images/build-performance.svg",
            "selectedParts": {
                "cpu": "cpu-03",
                "gpu": "gpu-04",
                "motherboard": "motherboard-03",
                "ram": "ram-03",
                "storage": "storage-03",
                "psu": "psu-04",
                "case": "case-03",
                "cooler": "cooler-03"
            }
        },
        {
            "id": "workstation",
            "name": "Workstation",
            "description": "3D-modellezéshez és rendereléshez, 12 processzormaggal, 64 GB RAM-mal és 16 GB VRAM-mal.",
            "image": "assets/images/build-workstation.svg",
            "selectedParts": {
                "cpu": "cpu-04",
                "gpu": "gpu-02",
                "motherboard": "motherboard-04",
                "ram": "ram-04",
                "storage": "storage-04",
                "psu": "psu-03",
                "case": "case-04",
                "cooler": "cooler-02"
            }
        }
    ]
};

const fallbackArtwork = {
    "assets/images/build-gaming.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 520\">\n    <defs>\n        <pattern id=\"frontMesh\" width=\"5\" height=\"5\" patternUnits=\"userSpaceOnUse\">\n            <path d=\"M0 0H5V5\" fill=\"none\" stroke=\"#0b1219\" stroke-width=\"1.6\" opacity=\".8\"/>\n            <circle cx=\"2.5\" cy=\"2.5\" r=\".6\" fill=\"#7f95a4\" opacity=\".35\"/>\n        </pattern>\n        <pattern id=\"topMesh\" width=\"5\" height=\"5\" patternUnits=\"userSpaceOnUse\">\n            <circle cx=\"2.5\" cy=\"2.5\" r=\"1\" fill=\"#798b99\" opacity=\".6\"/>\n        </pattern>\n        <linearGradient id=\"glass\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n            <stop stop-color=\"#acd9ee\" stop-opacity=\".09\"/>\n            <stop offset=\".55\" stop-color=\"#101b24\" stop-opacity=\".03\"/>\n            <stop offset=\"1\" stop-color=\"#acd9ee\" stop-opacity=\".08\"/>\n        </linearGradient>\n    </defs>\n    <ellipse cx=\"300.0\" cy=\"436.7\" rx=\"162.8\" ry=\"25\" fill=\"#03070b\" opacity=\".65\"/>\n    <polygon points=\"266.50,403.01 288.82,399.09 288.82,386.82 266.50,390.74\" fill=\"#141d25\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"266.50,403.01 247.12,397.43 247.12,385.16 266.50,390.74\" fill=\"#0e151b\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"266.50,390.74 288.82,386.82 269.44,381.24 247.12,385.16\" fill=\"#38454e\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"418.60,446.80 440.92,442.88 440.92,430.61 418.60,434.54\" fill=\"#141d25\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"418.60,446.80 399.22,441.22 399.22,428.96 418.60,434.54\" fill=\"#0e151b\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"418.60,434.54 440.92,430.61 421.54,425.04 399.22,428.96\" fill=\"#38454e\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"178.46,418.48 200.78,414.56 200.78,402.29 178.46,406.22\" fill=\"#141d25\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"178.46,418.48 159.08,412.90 159.08,400.64 178.46,406.22\" fill=\"#0e151b\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"178.46,406.22 200.78,402.29 181.40,396.71 159.08,400.64\" fill=\"#38454e\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"330.56,462.28 352.88,458.35 352.88,446.09 330.56,450.01\" fill=\"#141d25\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"330.56,462.28 311.18,456.70 311.18,444.43 330.56,450.01\" fill=\"#0e151b\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"330.56,450.01 352.88,446.09 333.50,440.51 311.18,444.43\" fill=\"#38454e\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"329.36,454.26 459.56,431.38 459.56,109.39 329.36,132.28\" fill=\"#28343e\" stroke=\"#52636f\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"329.36,454.26 140.44,399.87 140.44,77.88 329.36,132.28\" fill=\"#28343e\" stroke=\"#52636f\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"329.36,132.28 459.56,109.39 270.64,55.00 140.44,77.88\" fill=\"#34424d\" stroke=\"#52636f\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <g transform=\"matrix(0.62001 -0.10897 -0.48440 -0.13947 329.35781 132.27695)\">\n        <rect x=\"16\" y=\"65\" width=\"178\" height=\"295\" rx=\"5\" fill=\"#19242d\" stroke=\"#61717e\" stroke-width=\"1.5\"/>\n        <rect x=\"22\" y=\"72\" width=\"166\" height=\"281\" rx=\"3\" fill=\"url(#topMesh)\" stroke=\"none\" stroke-width=\"1\"/>\n        <path d=\"M 28 78 V 353\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 40 78 V 353\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 52 78 V 353\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 64 78 V 353\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 76 78 V 353\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 88 78 V 353\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 100 78 V 353\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 112 78 V 353\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 124 78 V 353\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 136 78 V 353\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 148 78 V 353\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 160 78 V 353\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 172 78 V 353\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 184 78 V 353\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <rect x=\"24\" y=\"19\" width=\"21\" height=\"8\" rx=\"1\" fill=\"#0a1117\" stroke=\"#637582\" stroke-width=\"1\"/>\n        <rect x=\"51\" y=\"19\" width=\"21\" height=\"8\" rx=\"1\" fill=\"#0a1117\" stroke=\"#637582\" stroke-width=\"1\"/>\n        <rect x=\"80\" y=\"20\" width=\"14\" height=\"6\" rx=\"2\" fill=\"#101a22\" stroke=\"#637582\" stroke-width=\"1\"/>\n        <circle cx=\"179\" cy=\"23\" r=\"8\" fill=\"#16232c\" stroke=\"#38BDF8\" stroke-width=\"1.8\"/>\n    </g>\n    <g transform=\"matrix(0.48440 0.13947 0.00000 0.76664 140.44051 77.88308)\">\n        <rect x=\"9\" y=\"9\" width=\"372\" height=\"402\" rx=\"3\" fill=\"#18232c\" stroke=\"#52636f\" stroke-width=\"1.4\"/>\n        <rect x=\"26\" y=\"25\" width=\"198.9\" height=\"231.00000000000003\" rx=\"3\" fill=\"#23343f\" stroke=\"#536978\" stroke-width=\"1\"/>\n        <rect x=\"34\" y=\"33\" width=\"63.648\" height=\"17\" rx=\"2\" fill=\"#4a5a67\" stroke=\"#748490\" stroke-width=\"1\"/>\n        <rect x=\"34\" y=\"55\" width=\"17\" height=\"87.78000000000002\" rx=\"2\" fill=\"#384b59\" stroke=\"#607282\" stroke-width=\"1\"/>\n        <path d=\"M 51 244.0 H 209.9 L 218.9 235.0\" fill=\"none\" stroke=\"#304654\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 51 235.0 H 209.9 L 218.9 226.0\" fill=\"none\" stroke=\"#304654\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 51 226.0 H 209.9 L 218.9 217.0\" fill=\"none\" stroke=\"#304654\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 51 217.0 H 209.9 L 218.9 208.0\" fill=\"none\" stroke=\"#304654\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 51 208.0 H 209.9 L 218.9 199.0\" fill=\"none\" stroke=\"#304654\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 51 199.0 H 209.9 L 218.9 190.0\" fill=\"none\" stroke=\"#304654\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <rect x=\"77.472\" y=\"68.16000000000001\" width=\"82\" height=\"80\" rx=\"3\" fill=\"#465764\" stroke=\"#7c909d\" stroke-width=\"1\"/>\n        <path d=\"M 81.472 74.16000000000001 H 155.47199999999998\" fill=\"none\" stroke=\"#7b8a95\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 81.472 83.16000000000001 H 155.47199999999998\" fill=\"none\" stroke=\"#7b8a95\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 81.472 92.16000000000001 H 155.47199999999998\" fill=\"none\" stroke=\"#7b8a95\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 81.472 101.16000000000001 H 155.47199999999998\" fill=\"none\" stroke=\"#7b8a95\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 81.472 110.16000000000001 H 155.47199999999998\" fill=\"none\" stroke=\"#7b8a95\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 81.472 119.16000000000001 H 155.47199999999998\" fill=\"none\" stroke=\"#7b8a95\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 81.472 128.16000000000003 H 155.47199999999998\" fill=\"none\" stroke=\"#7b8a95\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 81.472 137.16000000000003 H 155.47199999999998\" fill=\"none\" stroke=\"#7b8a95\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <rect x=\"146.47199999999998\" y=\"68.16000000000001\" width=\"15\" height=\"80\" rx=\"2\" fill=\"#17232d\" stroke=\"#4f6473\" stroke-width=\"1\"/>\n        <rect x=\"194.9\" y=\"60\" width=\"7\" height=\"87\" rx=\"1\" fill=\"#263c48\" stroke=\"#627a8a\" stroke-width=\"1.5\"/>\n        <rect x=\"206.9\" y=\"60\" width=\"7\" height=\"87\" rx=\"1\" fill=\"#263c48\" stroke=\"#627a8a\" stroke-width=\"1.5\"/>\n        <rect x=\"24\" y=\"252.0\" width=\"255\" height=\"39\" rx=\"3\" fill=\"#101820\" stroke=\"#5c6e7a\" stroke-width=\"1.6\"/>\n        <rect x=\"30\" y=\"257.0\" width=\"243\" height=\"7\" rx=\"1\" fill=\"#354754\" stroke=\"none\" stroke-width=\"1\"/>\n        <path d=\"M 35 280.0 H 269\" fill=\"none\" stroke=\"#6d8391\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 42 266.0 v7\" fill=\"none\" stroke=\"#52616d\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 51 266.0 v7\" fill=\"none\" stroke=\"#52616d\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 60 266.0 v7\" fill=\"none\" stroke=\"#52616d\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 69 266.0 v7\" fill=\"none\" stroke=\"#52616d\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 78 266.0 v7\" fill=\"none\" stroke=\"#52616d\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 87 266.0 v7\" fill=\"none\" stroke=\"#52616d\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <rect x=\"10\" y=\"340.2\" width=\"370\" height=\"69.8\" rx=\"2\" fill=\"#202c36\" stroke=\"#435460\" stroke-width=\"1\"/>\n        <rect x=\"25\" y=\"356.2\" width=\"338\" height=\"10\" rx=\"1\" fill=\"url(#topMesh)\" stroke=\"none\" stroke-width=\"1\"/>\n        <path d=\"M 12 340.2 H 378\" fill=\"none\" stroke=\"#687985\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <rect x=\"10\" y=\"10\" width=\"370\" height=\"330.2\" rx=\"2\" fill=\"url(#glass)\" stroke=\"none\" stroke-width=\"1\"/>\n        <path d=\"M 14 14 H 376 L 14 201.6 Z\" fill=\"#a3d8f4\" opacity=\".035\"/>\n        <circle cx=\"17\" cy=\"17\" r=\"2\" fill=\"#81919e\" stroke=\"none\" stroke-width=\"1\"/>\n        <circle cx=\"17\" cy=\"403\" r=\"2\" fill=\"#81919e\" stroke=\"none\" stroke-width=\"1\"/>\n        <circle cx=\"373\" cy=\"17\" r=\"2\" fill=\"#81919e\" stroke=\"none\" stroke-width=\"1\"/>\n        <circle cx=\"373\" cy=\"403\" r=\"2\" fill=\"#81919e\" stroke=\"none\" stroke-width=\"1\"/>\n    </g>\n    <g transform=\"matrix(0.62001 -0.10897 0.00000 0.76664 329.35781 132.27695)\">\n        <rect x=\"9\" y=\"9\" width=\"192\" height=\"402\" rx=\"3\" fill=\"#111a22\" stroke=\"#52636f\" stroke-width=\"1.4\"/>\n        <g transform=\"translate(105.0 136.5) scale(1.4000)\">\n            <rect x=\"-50\" y=\"-50\" width=\"100\" height=\"100\" rx=\"8\" fill=\"#121b23\" stroke=\"#384955\" stroke-width=\"1.5\"/>\n            <circle cx=\"0\" cy=\"0\" r=\"45\" fill=\"#0b1118\" stroke=\"#475764\" stroke-width=\"2\"/>\n            <circle cx=\"0\" cy=\"0\" r=\"42\" fill=\"none\" stroke=\"#38BDF8\" stroke-width=\"2.2\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(0.000)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(51.429)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(102.857)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(154.286)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(205.714)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(257.143)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(308.571)\"/>\n            <circle cx=\"0\" cy=\"0\" r=\"10\" fill=\"#101820\" stroke=\"#71828e\" stroke-width=\"1.5\"/>\n            <circle cx=\"-43\" cy=\"-43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n            <circle cx=\"-43\" cy=\"43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n            <circle cx=\"43\" cy=\"-43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n            <circle cx=\"43\" cy=\"43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n        </g>\n        <g transform=\"translate(105.0 283.5) scale(1.4000)\">\n            <rect x=\"-50\" y=\"-50\" width=\"100\" height=\"100\" rx=\"8\" fill=\"#121b23\" stroke=\"#384955\" stroke-width=\"1.5\"/>\n            <circle cx=\"0\" cy=\"0\" r=\"45\" fill=\"#0b1118\" stroke=\"#475764\" stroke-width=\"2\"/>\n            <circle cx=\"0\" cy=\"0\" r=\"42\" fill=\"none\" stroke=\"#38BDF8\" stroke-width=\"2.2\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(0.000)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(51.429)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(102.857)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(154.286)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(205.714)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(257.143)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(308.571)\"/>\n            <circle cx=\"0\" cy=\"0\" r=\"10\" fill=\"#101820\" stroke=\"#71828e\" stroke-width=\"1.5\"/>\n            <circle cx=\"-43\" cy=\"-43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n            <circle cx=\"-43\" cy=\"43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n            <circle cx=\"43\" cy=\"-43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n            <circle cx=\"43\" cy=\"43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n        </g>\n        <rect x=\"18\" y=\"18\" width=\"174\" height=\"384\" rx=\"4\" fill=\"url(#frontMesh)\" stroke=\"#405360\" stroke-width=\"1.2\"/>\n        <rect x=\"88.0\" y=\"396\" width=\"34\" height=\"3\" rx=\"1\" fill=\"#637583\" stroke=\"none\" stroke-width=\"1\"/>\n    </g>\n    <path d=\"M 140.44,77.88 L 329.36,132.28 L 459.56,109.39\" fill=\"none\" stroke=\"#52636f\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n    <path d=\"M 140.44,399.87 L 329.36,454.26 L 459.56,431.38\" fill=\"none\" stroke=\"#52636f\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>\n",
    "assets/images/build-office.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 520\">\n    <defs>\n        <pattern id=\"frontMesh\" width=\"5\" height=\"5\" patternUnits=\"userSpaceOnUse\">\n            <path d=\"M0 0H5V5\" fill=\"none\" stroke=\"#0b1219\" stroke-width=\"1.6\" opacity=\".8\"/>\n            <circle cx=\"2.5\" cy=\"2.5\" r=\".6\" fill=\"#7f95a4\" opacity=\".35\"/>\n        </pattern>\n        <pattern id=\"topMesh\" width=\"5\" height=\"5\" patternUnits=\"userSpaceOnUse\">\n            <circle cx=\"2.5\" cy=\"2.5\" r=\"1\" fill=\"#798b99\" opacity=\".6\"/>\n        </pattern>\n        <linearGradient id=\"glass\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n            <stop stop-color=\"#acd9ee\" stop-opacity=\".09\"/>\n            <stop offset=\".55\" stop-color=\"#101b24\" stop-opacity=\".03\"/>\n            <stop offset=\"1\" stop-color=\"#acd9ee\" stop-opacity=\".08\"/>\n        </linearGradient>\n    </defs>\n    <ellipse cx=\"300.0\" cy=\"395.1\" rx=\"155.0\" ry=\"25\" fill=\"#03070b\" opacity=\".65\"/>\n    <polygon points=\"262.11,364.16 286.51,359.87 286.51,346.46 262.11,350.75\" fill=\"#141d25\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"262.11,364.16 240.93,358.06 240.93,344.65 262.11,350.75\" fill=\"#0e151b\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"262.11,350.75 286.51,346.46 265.33,340.37 240.93,344.65\" fill=\"#38454e\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"407.18,405.93 431.58,401.64 431.58,388.23 407.18,392.52\" fill=\"#141d25\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"407.18,405.93 386.01,399.83 386.01,386.42 407.18,392.52\" fill=\"#0e151b\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"407.18,392.52 431.58,388.23 410.40,382.14 386.01,386.42\" fill=\"#38454e\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"189.60,376.90 213.99,372.62 213.99,359.21 189.60,363.50\" fill=\"#141d25\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"189.60,376.90 168.42,370.81 168.42,357.40 189.60,363.50\" fill=\"#0e151b\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"189.60,363.50 213.99,359.21 192.82,353.11 168.42,357.40\" fill=\"#38454e\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"334.67,418.67 359.07,414.39 359.07,400.98 334.67,405.27\" fill=\"#141d25\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"334.67,418.67 313.49,412.58 313.49,399.17 334.67,405.27\" fill=\"#0e151b\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"334.67,405.27 359.07,400.98 337.89,394.88 313.49,399.17\" fill=\"#38454e\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"333.36,409.92 451.95,389.07 451.95,108.36 333.36,129.20\" fill=\"#28343e\" stroke=\"#52636f\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"333.36,409.92 148.05,356.56 148.05,75.84 333.36,129.20\" fill=\"#28343e\" stroke=\"#52636f\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"333.36,129.20 451.95,108.36 266.64,55.00 148.05,75.84\" fill=\"#34424d\" stroke=\"#52636f\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <g transform=\"matrix(0.67769 -0.11910 -0.52947 -0.15245 333.35924 129.19972)\">\n        <rect x=\"16\" y=\"65\" width=\"143\" height=\"255\" rx=\"5\" fill=\"#19242d\" stroke=\"#61717e\" stroke-width=\"1.5\"/>\n        <rect x=\"22\" y=\"72\" width=\"131\" height=\"241\" rx=\"3\" fill=\"url(#topMesh)\" stroke=\"none\" stroke-width=\"1\"/>\n        <path d=\"M 28 78 V 313\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 40 78 V 313\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 52 78 V 313\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 64 78 V 313\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 76 78 V 313\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 88 78 V 313\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 100 78 V 313\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 112 78 V 313\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 124 78 V 313\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 136 78 V 313\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 148 78 V 313\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <rect x=\"24\" y=\"19\" width=\"21\" height=\"8\" rx=\"1\" fill=\"#0a1117\" stroke=\"#637582\" stroke-width=\"1\"/>\n        <rect x=\"51\" y=\"19\" width=\"21\" height=\"8\" rx=\"1\" fill=\"#0a1117\" stroke=\"#637582\" stroke-width=\"1\"/>\n        <rect x=\"80\" y=\"20\" width=\"14\" height=\"6\" rx=\"2\" fill=\"#101a22\" stroke=\"#637582\" stroke-width=\"1\"/>\n        <circle cx=\"144\" cy=\"23\" r=\"8\" fill=\"#16232c\" stroke=\"#38BDF8\" stroke-width=\"1.8\"/>\n    </g>\n    <g transform=\"matrix(0.52947 0.15245 0.00000 0.83796 148.04514 75.84330)\">\n        <rect x=\"9\" y=\"9\" width=\"332\" height=\"317\" rx=\"3\" fill=\"#28343e\" stroke=\"#52636f\" stroke-width=\"1.4\"/>\n        <rect x=\"22\" y=\"22\" width=\"306\" height=\"291\" rx=\"2\" fill=\"#28343e\" stroke=\"#45535e\" stroke-width=\"1\"/>\n        <path d=\"M 22 287 H 328\" fill=\"none\" stroke=\"#697782\" stroke-width=\"1.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <circle cx=\"17\" cy=\"17\" r=\"2\" fill=\"#81919e\" stroke=\"none\" stroke-width=\"1\"/>\n        <circle cx=\"17\" cy=\"318\" r=\"2\" fill=\"#81919e\" stroke=\"none\" stroke-width=\"1\"/>\n        <circle cx=\"333\" cy=\"17\" r=\"2\" fill=\"#81919e\" stroke=\"none\" stroke-width=\"1\"/>\n        <circle cx=\"333\" cy=\"318\" r=\"2\" fill=\"#81919e\" stroke=\"none\" stroke-width=\"1\"/>\n    </g>\n    <g transform=\"matrix(0.67769 -0.11910 0.00000 0.83796 333.35924 129.19972)\">\n        <rect x=\"9\" y=\"9\" width=\"157\" height=\"317\" rx=\"3\" fill=\"#111a22\" stroke=\"#52636f\" stroke-width=\"1.4\"/>\n        <rect x=\"23\" y=\"20\" width=\"129\" height=\"295\" rx=\"3\" fill=\"#28343e\" stroke=\"#52626f\" stroke-width=\"1\"/>\n        <rect x=\"13\" y=\"25\" width=\"6\" height=\"285\" rx=\"0\" fill=\"url(#topMesh)\" stroke=\"none\" stroke-width=\"1\"/>\n        <rect x=\"156\" y=\"25\" width=\"6\" height=\"285\" rx=\"0\" fill=\"url(#topMesh)\" stroke=\"none\" stroke-width=\"1\"/>\n        <path d=\"M 72.5 296 h30\" fill=\"none\" stroke=\"#38BDF8\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n    </g>\n    <path d=\"M 148.05,75.84 L 333.36,129.20 L 451.95,108.36\" fill=\"none\" stroke=\"#52636f\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n    <path d=\"M 148.05,356.56 L 333.36,409.92 L 451.95,389.07\" fill=\"none\" stroke=\"#52636f\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>\n",
    "assets/images/build-performance.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 520\">\n    <defs>\n        <pattern id=\"frontMesh\" width=\"5\" height=\"5\" patternUnits=\"userSpaceOnUse\">\n            <path d=\"M0 0H5V5\" fill=\"none\" stroke=\"#0b1219\" stroke-width=\"1.6\" opacity=\".8\"/>\n            <circle cx=\"2.5\" cy=\"2.5\" r=\".6\" fill=\"#7f95a4\" opacity=\".35\"/>\n        </pattern>\n        <pattern id=\"topMesh\" width=\"5\" height=\"5\" patternUnits=\"userSpaceOnUse\">\n            <circle cx=\"2.5\" cy=\"2.5\" r=\"1\" fill=\"#798b99\" opacity=\".6\"/>\n        </pattern>\n        <linearGradient id=\"glass\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n            <stop stop-color=\"#acd9ee\" stop-opacity=\".09\"/>\n            <stop offset=\".55\" stop-color=\"#101b24\" stop-opacity=\".03\"/>\n            <stop offset=\"1\" stop-color=\"#acd9ee\" stop-opacity=\".08\"/>\n        </linearGradient>\n    </defs>\n    <ellipse cx=\"300.0\" cy=\"434.9\" rx=\"170.4\" ry=\"25\" fill=\"#03070b\" opacity=\".65\"/>\n    <polygon points=\"261.36,397.53 280.76,394.12 280.76,383.46 261.36,386.87\" fill=\"#141d25\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"261.36,397.53 244.51,392.68 244.51,382.02 261.36,386.87\" fill=\"#0e151b\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"261.36,386.87 280.76,383.46 263.92,378.61 244.51,382.02\" fill=\"#38454e\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"431.49,446.52 450.89,443.11 450.89,432.44 431.49,435.85\" fill=\"#141d25\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"431.49,446.52 414.64,441.67 414.64,431.00 431.49,435.85\" fill=\"#0e151b\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"431.49,435.85 450.89,432.44 434.05,427.59 414.64,431.00\" fill=\"#38454e\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"165.95,414.30 185.36,410.89 185.36,400.23 165.95,403.64\" fill=\"#141d25\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"165.95,414.30 149.11,409.45 149.11,398.79 165.95,403.64\" fill=\"#0e151b\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"165.95,403.64 185.36,400.23 168.51,395.38 149.11,398.79\" fill=\"#38454e\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"336.08,463.29 355.49,459.87 355.49,449.21 336.08,452.62\" fill=\"#141d25\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"336.08,463.29 319.24,458.44 319.24,447.77 336.08,452.62\" fill=\"#0e151b\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"336.08,452.62 355.49,449.21 338.64,444.36 319.24,447.77\" fill=\"#38454e\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"335.04,456.32 467.10,433.11 467.10,113.20 335.04,136.41\" fill=\"#28343e\" stroke=\"#52636f\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"335.04,456.32 132.90,398.12 132.90,78.21 335.04,136.41\" fill=\"#28343e\" stroke=\"#52636f\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"335.04,136.41 467.10,113.20 264.96,55.00 132.90,78.21\" fill=\"#34424d\" stroke=\"#52636f\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <g transform=\"matrix(0.53901 -0.09473 -0.42112 -0.12125 335.04014 136.40937)\">\n        <rect x=\"16\" y=\"65\" width=\"213\" height=\"385\" rx=\"5\" fill=\"#19242d\" stroke=\"#61717e\" stroke-width=\"1.5\"/>\n        <rect x=\"22\" y=\"72\" width=\"201\" height=\"371\" rx=\"3\" fill=\"url(#topMesh)\" stroke=\"none\" stroke-width=\"1\"/>\n        <path d=\"M 28 78 V 443\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 40 78 V 443\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 52 78 V 443\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 64 78 V 443\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 76 78 V 443\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 88 78 V 443\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 100 78 V 443\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 112 78 V 443\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 124 78 V 443\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 136 78 V 443\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 148 78 V 443\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 160 78 V 443\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 172 78 V 443\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 184 78 V 443\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 196 78 V 443\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 208 78 V 443\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <rect x=\"24\" y=\"19\" width=\"21\" height=\"8\" rx=\"1\" fill=\"#0a1117\" stroke=\"#637582\" stroke-width=\"1\"/>\n        <rect x=\"51\" y=\"19\" width=\"21\" height=\"8\" rx=\"1\" fill=\"#0a1117\" stroke=\"#637582\" stroke-width=\"1\"/>\n        <rect x=\"80\" y=\"20\" width=\"14\" height=\"6\" rx=\"2\" fill=\"#101a22\" stroke=\"#637582\" stroke-width=\"1\"/>\n        <circle cx=\"214\" cy=\"23\" r=\"8\" fill=\"#16232c\" stroke=\"#38BDF8\" stroke-width=\"1.8\"/>\n    </g>\n    <g transform=\"matrix(0.42112 0.12125 0.00000 0.66648 132.90286 78.20915)\">\n        <rect x=\"9\" y=\"9\" width=\"462\" height=\"462\" rx=\"3\" fill=\"#18232c\" stroke=\"#52636f\" stroke-width=\"1.4\"/>\n        <rect x=\"26\" y=\"25\" width=\"244.8\" height=\"264.0\" rx=\"3\" fill=\"#23343f\" stroke=\"#536978\" stroke-width=\"1\"/>\n        <rect x=\"34\" y=\"33\" width=\"78.336\" height=\"17\" rx=\"2\" fill=\"#4a5a67\" stroke=\"#748490\" stroke-width=\"1\"/>\n        <rect x=\"34\" y=\"55\" width=\"17\" height=\"100.32000000000001\" rx=\"2\" fill=\"#384b59\" stroke=\"#607282\" stroke-width=\"1\"/>\n        <path d=\"M 51 277.0 H 255.8 L 264.8 268.0\" fill=\"none\" stroke=\"#304654\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 51 268.0 H 255.8 L 264.8 259.0\" fill=\"none\" stroke=\"#304654\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 51 259.0 H 255.8 L 264.8 250.0\" fill=\"none\" stroke=\"#304654\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 51 250.0 H 255.8 L 264.8 241.0\" fill=\"none\" stroke=\"#304654\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 51 241.0 H 255.8 L 264.8 232.0\" fill=\"none\" stroke=\"#304654\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 51 232.0 H 255.8 L 264.8 223.0\" fill=\"none\" stroke=\"#304654\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <circle cx=\"143.50400000000002\" cy=\"120.03999999999999\" r=\"34\" fill=\"#0f1b25\" stroke=\"#62727d\" stroke-width=\"2\"/>\n        <circle cx=\"143.50400000000002\" cy=\"120.03999999999999\" r=\"28\" fill=\"#182e3b\" stroke=\"#38BDF8\" stroke-width=\"2.5\"/>\n        <circle cx=\"143.50400000000002\" cy=\"120.03999999999999\" r=\"12\" fill=\"#233b49\" stroke=\"#557a8d\" stroke-width=\"1\"/>\n        <path d=\"M 167.50400000000002 113.03999999999999 C 223.50400000000002 113.03999999999999, 410 70, 418 32\" fill=\"none\" stroke=\"#101820\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 167.50400000000002 127.03999999999999 C 223.50400000000002 127.03999999999999, 410 70, 418 32\" fill=\"none\" stroke=\"#101820\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <rect x=\"45\" y=\"13\" width=\"387\" height=\"14\" rx=\"2\" fill=\"#263743\" stroke=\"#566875\" stroke-width=\"1\"/>\n        <rect x=\"240.8\" y=\"60\" width=\"7\" height=\"87\" rx=\"1\" fill=\"#263c48\" stroke=\"#38BDF8\" stroke-width=\"1.5\"/>\n        <rect x=\"252.8\" y=\"60\" width=\"7\" height=\"87\" rx=\"1\" fill=\"#263c48\" stroke=\"#38BDF8\" stroke-width=\"1.5\"/>\n        <rect x=\"24\" y=\"288.0\" width=\"305\" height=\"39\" rx=\"3\" fill=\"#101820\" stroke=\"#5c6e7a\" stroke-width=\"1.6\"/>\n        <rect x=\"30\" y=\"293.0\" width=\"293\" height=\"7\" rx=\"1\" fill=\"#354754\" stroke=\"none\" stroke-width=\"1\"/>\n        <path d=\"M 35 316.0 H 319\" fill=\"none\" stroke=\"#38BDF8\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 42 302.0 v7\" fill=\"none\" stroke=\"#52616d\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 51 302.0 v7\" fill=\"none\" stroke=\"#52616d\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 60 302.0 v7\" fill=\"none\" stroke=\"#52616d\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 69 302.0 v7\" fill=\"none\" stroke=\"#52616d\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 78 302.0 v7\" fill=\"none\" stroke=\"#52616d\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 87 302.0 v7\" fill=\"none\" stroke=\"#52616d\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <rect x=\"10\" y=\"388.8\" width=\"460\" height=\"81.2\" rx=\"2\" fill=\"#202c36\" stroke=\"#435460\" stroke-width=\"1\"/>\n        <rect x=\"25\" y=\"404.8\" width=\"428\" height=\"10\" rx=\"1\" fill=\"url(#topMesh)\" stroke=\"none\" stroke-width=\"1\"/>\n        <path d=\"M 12 388.8 H 468\" fill=\"none\" stroke=\"#687985\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <rect x=\"10\" y=\"10\" width=\"460\" height=\"378.8\" rx=\"2\" fill=\"url(#glass)\" stroke=\"none\" stroke-width=\"1\"/>\n        <path d=\"M 14 14 H 466 L 14 230.39999999999998 Z\" fill=\"#a3d8f4\" opacity=\".035\"/>\n        <circle cx=\"17\" cy=\"17\" r=\"2\" fill=\"#81919e\" stroke=\"none\" stroke-width=\"1\"/>\n        <circle cx=\"17\" cy=\"463\" r=\"2\" fill=\"#81919e\" stroke=\"none\" stroke-width=\"1\"/>\n        <circle cx=\"463\" cy=\"17\" r=\"2\" fill=\"#81919e\" stroke=\"none\" stroke-width=\"1\"/>\n        <circle cx=\"463\" cy=\"463\" r=\"2\" fill=\"#81919e\" stroke=\"none\" stroke-width=\"1\"/>\n    </g>\n    <g transform=\"matrix(0.53901 -0.09473 0.00000 0.66648 335.04014 136.40937)\">\n        <rect x=\"9\" y=\"9\" width=\"227\" height=\"462\" rx=\"3\" fill=\"#111a22\" stroke=\"#52636f\" stroke-width=\"1.4\"/>\n        <g transform=\"translate(122.5 113.0) scale(1.2000)\">\n            <rect x=\"-50\" y=\"-50\" width=\"100\" height=\"100\" rx=\"8\" fill=\"#121b23\" stroke=\"#384955\" stroke-width=\"1.5\"/>\n            <circle cx=\"0\" cy=\"0\" r=\"45\" fill=\"#0b1118\" stroke=\"#475764\" stroke-width=\"2\"/>\n            <circle cx=\"0\" cy=\"0\" r=\"42\" fill=\"none\" stroke=\"#38BDF8\" stroke-width=\"2.2\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(0.000)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(51.429)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(102.857)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(154.286)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(205.714)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(257.143)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(308.571)\"/>\n            <circle cx=\"0\" cy=\"0\" r=\"10\" fill=\"#101820\" stroke=\"#71828e\" stroke-width=\"1.5\"/>\n            <circle cx=\"-43\" cy=\"-43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n            <circle cx=\"-43\" cy=\"43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n            <circle cx=\"43\" cy=\"-43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n            <circle cx=\"43\" cy=\"43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n        </g>\n        <g transform=\"translate(122.5 240.0) scale(1.2000)\">\n            <rect x=\"-50\" y=\"-50\" width=\"100\" height=\"100\" rx=\"8\" fill=\"#121b23\" stroke=\"#384955\" stroke-width=\"1.5\"/>\n            <circle cx=\"0\" cy=\"0\" r=\"45\" fill=\"#0b1118\" stroke=\"#475764\" stroke-width=\"2\"/>\n            <circle cx=\"0\" cy=\"0\" r=\"42\" fill=\"none\" stroke=\"#38BDF8\" stroke-width=\"2.2\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(0.000)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(51.429)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(102.857)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(154.286)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(205.714)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(257.143)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(308.571)\"/>\n            <circle cx=\"0\" cy=\"0\" r=\"10\" fill=\"#101820\" stroke=\"#71828e\" stroke-width=\"1.5\"/>\n            <circle cx=\"-43\" cy=\"-43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n            <circle cx=\"-43\" cy=\"43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n            <circle cx=\"43\" cy=\"-43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n            <circle cx=\"43\" cy=\"43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n        </g>\n        <g transform=\"translate(122.5 367.0) scale(1.2000)\">\n            <rect x=\"-50\" y=\"-50\" width=\"100\" height=\"100\" rx=\"8\" fill=\"#121b23\" stroke=\"#384955\" stroke-width=\"1.5\"/>\n            <circle cx=\"0\" cy=\"0\" r=\"45\" fill=\"#0b1118\" stroke=\"#475764\" stroke-width=\"2\"/>\n            <circle cx=\"0\" cy=\"0\" r=\"42\" fill=\"none\" stroke=\"#38BDF8\" stroke-width=\"2.2\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(0.000)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(51.429)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(102.857)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(154.286)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(205.714)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(257.143)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(308.571)\"/>\n            <circle cx=\"0\" cy=\"0\" r=\"10\" fill=\"#101820\" stroke=\"#71828e\" stroke-width=\"1.5\"/>\n            <circle cx=\"-43\" cy=\"-43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n            <circle cx=\"-43\" cy=\"43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n            <circle cx=\"43\" cy=\"-43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n            <circle cx=\"43\" cy=\"43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n        </g>\n        <rect x=\"18\" y=\"18\" width=\"209\" height=\"444\" rx=\"4\" fill=\"url(#glass)\" stroke=\"#657b89\" stroke-width=\"1.2\"/>\n        <rect x=\"105.5\" y=\"456\" width=\"34\" height=\"3\" rx=\"1\" fill=\"#637583\" stroke=\"none\" stroke-width=\"1\"/>\n    </g>\n    <path d=\"M 132.90,78.21 L 335.04,136.41 L 467.10,113.20\" fill=\"none\" stroke=\"#52636f\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n    <path d=\"M 132.90,398.12 L 335.04,456.32 L 467.10,433.11\" fill=\"none\" stroke=\"#52636f\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>\n",
    "assets/images/build-workstation.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 520\">\n    <defs>\n        <pattern id=\"frontMesh\" width=\"5\" height=\"5\" patternUnits=\"userSpaceOnUse\">\n            <path d=\"M0 0H5V5\" fill=\"none\" stroke=\"#0b1219\" stroke-width=\"1.6\" opacity=\".8\"/>\n            <circle cx=\"2.5\" cy=\"2.5\" r=\".6\" fill=\"#7f95a4\" opacity=\".35\"/>\n        </pattern>\n        <pattern id=\"topMesh\" width=\"5\" height=\"5\" patternUnits=\"userSpaceOnUse\">\n            <circle cx=\"2.5\" cy=\"2.5\" r=\"1\" fill=\"#798b99\" opacity=\".6\"/>\n        </pattern>\n        <linearGradient id=\"glass\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n            <stop stop-color=\"#acd9ee\" stop-opacity=\".09\"/>\n            <stop offset=\".55\" stop-color=\"#101b24\" stop-opacity=\".03\"/>\n            <stop offset=\"1\" stop-color=\"#acd9ee\" stop-opacity=\".08\"/>\n        </linearGradient>\n    </defs>\n    <ellipse cx=\"300.0\" cy=\"435.8\" rx=\"166.2\" ry=\"25\" fill=\"#03070b\" opacity=\".65\"/>\n    <polygon points=\"260.53,399.60 280.43,396.10 280.43,385.16 260.53,388.65\" fill=\"#141d25\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"260.53,399.60 243.24,394.62 243.24,383.68 260.53,388.65\" fill=\"#0e151b\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"260.53,388.65 280.43,385.16 263.15,380.18 243.24,383.68\" fill=\"#38454e\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"426.44,447.37 446.35,443.87 446.35,432.93 426.44,436.42\" fill=\"#141d25\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"426.44,447.37 409.15,442.39 409.15,431.45 426.44,436.42\" fill=\"#0e151b\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"426.44,436.42 446.35,432.93 429.06,427.95 409.15,431.45\" fill=\"#38454e\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"170.94,415.34 190.85,411.84 190.85,400.90 170.94,404.40\" fill=\"#141d25\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"170.94,415.34 153.65,410.36 153.65,399.42 170.94,404.40\" fill=\"#0e151b\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"170.94,404.40 190.85,400.90 173.56,395.92 153.65,399.42\" fill=\"#38454e\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"336.85,463.11 356.76,459.61 356.76,448.67 336.85,452.17\" fill=\"#141d25\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"336.85,463.11 319.57,458.13 319.57,447.19 336.85,452.17\" fill=\"#0e151b\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"336.85,452.17 356.76,448.67 339.47,443.69 319.57,447.19\" fill=\"#38454e\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"335.78,455.96 462.97,433.61 462.97,112.22 335.78,134.58\" fill=\"#aebbc4\" stroke=\"#d4dce1\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"335.78,455.96 137.03,398.74 137.03,77.35 335.78,134.58\" fill=\"#aebbc4\" stroke=\"#d4dce1\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"335.78,134.58 462.97,112.22 264.22,55.00 137.03,77.35\" fill=\"#c4ced5\" stroke=\"#d4dce1\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <g transform=\"matrix(0.55301 -0.09719 -0.43206 -0.12440 335.77765 134.57890)\">\n        <rect x=\"16\" y=\"65\" width=\"198\" height=\"365\" rx=\"5\" fill=\"#19242d\" stroke=\"#61717e\" stroke-width=\"1.5\"/>\n        <rect x=\"22\" y=\"72\" width=\"186\" height=\"351\" rx=\"3\" fill=\"url(#topMesh)\" stroke=\"none\" stroke-width=\"1\"/>\n        <path d=\"M 28 78 V 423\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 40 78 V 423\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 52 78 V 423\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 64 78 V 423\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 76 78 V 423\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 88 78 V 423\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 100 78 V 423\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 112 78 V 423\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 124 78 V 423\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 136 78 V 423\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 148 78 V 423\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 160 78 V 423\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 172 78 V 423\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 184 78 V 423\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 196 78 V 423\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <rect x=\"24\" y=\"19\" width=\"21\" height=\"8\" rx=\"1\" fill=\"#0a1117\" stroke=\"#637582\" stroke-width=\"1\"/>\n        <rect x=\"51\" y=\"19\" width=\"21\" height=\"8\" rx=\"1\" fill=\"#0a1117\" stroke=\"#637582\" stroke-width=\"1\"/>\n        <rect x=\"80\" y=\"20\" width=\"14\" height=\"6\" rx=\"2\" fill=\"#101a22\" stroke=\"#637582\" stroke-width=\"1\"/>\n        <circle cx=\"199\" cy=\"23\" r=\"8\" fill=\"#16232c\" stroke=\"#38BDF8\" stroke-width=\"1.8\"/>\n    </g>\n    <g transform=\"matrix(0.43206 0.12440 0.00000 0.68380 137.02902 77.35436)\">\n        <rect x=\"9\" y=\"9\" width=\"442\" height=\"452\" rx=\"3\" fill=\"#aebbc4\" stroke=\"#d4dce1\" stroke-width=\"1.4\"/>\n        <rect x=\"22\" y=\"22\" width=\"416\" height=\"426\" rx=\"2\" fill=\"#aebbc4\" stroke=\"#45535e\" stroke-width=\"1\"/>\n        <path d=\"M 22 422 H 438\" fill=\"none\" stroke=\"#697782\" stroke-width=\"1.1\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <circle cx=\"17\" cy=\"17\" r=\"2\" fill=\"#81919e\" stroke=\"none\" stroke-width=\"1\"/>\n        <circle cx=\"17\" cy=\"453\" r=\"2\" fill=\"#81919e\" stroke=\"none\" stroke-width=\"1\"/>\n        <circle cx=\"443\" cy=\"17\" r=\"2\" fill=\"#81919e\" stroke=\"none\" stroke-width=\"1\"/>\n        <circle cx=\"443\" cy=\"453\" r=\"2\" fill=\"#81919e\" stroke=\"none\" stroke-width=\"1\"/>\n    </g>\n    <g transform=\"matrix(0.55301 -0.09719 0.00000 0.68380 335.77765 134.57890)\">\n        <rect x=\"9\" y=\"9\" width=\"212\" height=\"452\" rx=\"3\" fill=\"#111a22\" stroke=\"#d4dce1\" stroke-width=\"1.4\"/>\n        <rect x=\"23\" y=\"20\" width=\"184\" height=\"430\" rx=\"3\" fill=\"#aebbc4\" stroke=\"#52626f\" stroke-width=\"1\"/>\n        <rect x=\"13\" y=\"25\" width=\"6\" height=\"420\" rx=\"0\" fill=\"url(#topMesh)\" stroke=\"none\" stroke-width=\"1\"/>\n        <rect x=\"211\" y=\"25\" width=\"6\" height=\"420\" rx=\"0\" fill=\"url(#topMesh)\" stroke=\"none\" stroke-width=\"1\"/>\n        <path d=\"M 100.0 431 h30\" fill=\"none\" stroke=\"#38BDF8\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n    </g>\n    <path d=\"M 137.03,77.35 L 335.78,134.58 L 462.97,112.22\" fill=\"none\" stroke=\"#d4dce1\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n    <path d=\"M 137.03,398.74 L 335.78,455.96 L 462.97,433.61\" fill=\"none\" stroke=\"#d4dce1\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>\n",
    "assets/images/rigworks-home-pc.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 520\">\n    <defs>\n        <pattern id=\"frontMesh\" width=\"5\" height=\"5\" patternUnits=\"userSpaceOnUse\">\n            <path d=\"M0 0H5V5\" fill=\"none\" stroke=\"#0b1219\" stroke-width=\"1.6\" opacity=\".8\"/>\n            <circle cx=\"2.5\" cy=\"2.5\" r=\".6\" fill=\"#7f95a4\" opacity=\".35\"/>\n        </pattern>\n        <pattern id=\"topMesh\" width=\"5\" height=\"5\" patternUnits=\"userSpaceOnUse\">\n            <circle cx=\"2.5\" cy=\"2.5\" r=\"1\" fill=\"#798b99\" opacity=\".6\"/>\n        </pattern>\n        <linearGradient id=\"glass\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\">\n            <stop stop-color=\"#acd9ee\" stop-opacity=\".09\"/>\n            <stop offset=\".55\" stop-color=\"#101b24\" stop-opacity=\".03\"/>\n            <stop offset=\"1\" stop-color=\"#acd9ee\" stop-opacity=\".08\"/>\n        </linearGradient>\n    </defs>\n    <ellipse cx=\"300.0\" cy=\"435.5\" rx=\"167.9\" ry=\"25\" fill=\"#03070b\" opacity=\".65\"/>\n    <polygon points=\"265.33,400.11 286.75,396.34 286.75,384.57 265.33,388.33\" fill=\"#141d25\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"265.33,400.11 246.73,394.75 246.73,382.98 265.33,388.33\" fill=\"#0e151b\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"265.33,388.33 286.75,384.57 268.15,379.21 246.73,382.98\" fill=\"#38454e\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"425.29,446.16 446.71,442.40 446.71,430.62 425.29,434.39\" fill=\"#141d25\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"425.29,446.16 406.69,440.81 406.69,429.03 425.29,434.39\" fill=\"#0e151b\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"425.29,434.39 446.71,430.62 428.11,425.27 406.69,429.03\" fill=\"#38454e\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"171.89,416.53 193.31,412.76 193.31,400.99 171.89,404.75\" fill=\"#141d25\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"171.89,416.53 153.29,411.17 153.29,399.40 171.89,404.75\" fill=\"#0e151b\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"171.89,404.75 193.31,400.99 174.71,395.63 153.29,399.40\" fill=\"#38454e\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"331.85,462.59 353.27,458.82 353.27,447.05 331.85,450.81\" fill=\"#141d25\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"331.85,462.59 313.25,457.23 313.25,445.46 331.85,450.81\" fill=\"#0e151b\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"331.85,450.81 353.27,447.05 334.67,441.69 313.25,445.46\" fill=\"#38454e\" stroke=\"#465867\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"330.69,454.89 464.61,431.36 464.61,111.23 330.69,134.77\" fill=\"#28343e\" stroke=\"#52636f\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"330.69,454.89 135.39,398.66 135.39,78.54 330.69,134.77\" fill=\"#28343e\" stroke=\"#52636f\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <polygon points=\"330.69,134.77 464.61,111.23 269.31,55.00 135.39,78.54\" fill=\"#34424d\" stroke=\"#52636f\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/>\n    <g transform=\"matrix(0.59517 -0.10460 -0.46500 -0.13388 330.69297 134.76688)\">\n        <rect x=\"16\" y=\"65\" width=\"193\" height=\"325\" rx=\"5\" fill=\"#19242d\" stroke=\"#61717e\" stroke-width=\"1.5\"/>\n        <rect x=\"22\" y=\"72\" width=\"181\" height=\"311\" rx=\"3\" fill=\"url(#topMesh)\" stroke=\"none\" stroke-width=\"1\"/>\n        <path d=\"M 28 78 V 383\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 40 78 V 383\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 52 78 V 383\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 64 78 V 383\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 76 78 V 383\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 88 78 V 383\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 100 78 V 383\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 112 78 V 383\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 124 78 V 383\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 136 78 V 383\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 148 78 V 383\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 160 78 V 383\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 172 78 V 383\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 184 78 V 383\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 196 78 V 383\" fill=\"none\" stroke=\"#45545e\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <rect x=\"24\" y=\"19\" width=\"21\" height=\"8\" rx=\"1\" fill=\"#0a1117\" stroke=\"#637582\" stroke-width=\"1\"/>\n        <rect x=\"51\" y=\"19\" width=\"21\" height=\"8\" rx=\"1\" fill=\"#0a1117\" stroke=\"#637582\" stroke-width=\"1\"/>\n        <rect x=\"80\" y=\"20\" width=\"14\" height=\"6\" rx=\"2\" fill=\"#101a22\" stroke=\"#637582\" stroke-width=\"1\"/>\n        <circle cx=\"194\" cy=\"23\" r=\"8\" fill=\"#16232c\" stroke=\"#38BDF8\" stroke-width=\"1.8\"/>\n    </g>\n    <g transform=\"matrix(0.46500 0.13388 0.00000 0.73593 135.39352 78.53544)\">\n        <rect x=\"9\" y=\"9\" width=\"402\" height=\"417\" rx=\"3\" fill=\"#18232c\" stroke=\"#52636f\" stroke-width=\"1.4\"/>\n        <rect x=\"26\" y=\"25\" width=\"214.20000000000002\" height=\"239.25000000000003\" rx=\"3\" fill=\"#23343f\" stroke=\"#536978\" stroke-width=\"1\"/>\n        <rect x=\"34\" y=\"33\" width=\"68.54400000000001\" height=\"17\" rx=\"2\" fill=\"#4a5a67\" stroke=\"#748490\" stroke-width=\"1\"/>\n        <rect x=\"34\" y=\"55\" width=\"17\" height=\"90.915\" rx=\"2\" fill=\"#384b59\" stroke=\"#607282\" stroke-width=\"1\"/>\n        <path d=\"M 51 252.25 H 225.20000000000002 L 234.20000000000002 243.25\" fill=\"none\" stroke=\"#304654\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 51 243.25 H 225.20000000000002 L 234.20000000000002 234.25\" fill=\"none\" stroke=\"#304654\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 51 234.25 H 225.20000000000002 L 234.20000000000002 225.25\" fill=\"none\" stroke=\"#304654\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 51 225.25 H 225.20000000000002 L 234.20000000000002 216.25\" fill=\"none\" stroke=\"#304654\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 51 216.25 H 225.20000000000002 L 234.20000000000002 207.25\" fill=\"none\" stroke=\"#304654\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 51 207.25 H 225.20000000000002 L 234.20000000000002 198.25\" fill=\"none\" stroke=\"#304654\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <circle cx=\"128.816\" cy=\"111.13000000000001\" r=\"34\" fill=\"#0f1b25\" stroke=\"#62727d\" stroke-width=\"2\"/>\n        <circle cx=\"128.816\" cy=\"111.13000000000001\" r=\"28\" fill=\"#182e3b\" stroke=\"#38BDF8\" stroke-width=\"2.5\"/>\n        <circle cx=\"128.816\" cy=\"111.13000000000001\" r=\"12\" fill=\"#233b49\" stroke=\"#557a8d\" stroke-width=\"1\"/>\n        <path d=\"M 152.816 104.13000000000001 C 208.816 104.13000000000001, 350 70, 358 32\" fill=\"none\" stroke=\"#101820\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 152.816 118.13000000000001 C 208.816 118.13000000000001, 350 70, 358 32\" fill=\"none\" stroke=\"#101820\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <rect x=\"45\" y=\"13\" width=\"327\" height=\"14\" rx=\"2\" fill=\"#263743\" stroke=\"#566875\" stroke-width=\"1\"/>\n        <rect x=\"210.20000000000002\" y=\"60\" width=\"7\" height=\"87\" rx=\"1\" fill=\"#263c48\" stroke=\"#38BDF8\" stroke-width=\"1.5\"/>\n        <rect x=\"222.20000000000002\" y=\"60\" width=\"7\" height=\"87\" rx=\"1\" fill=\"#263c48\" stroke=\"#38BDF8\" stroke-width=\"1.5\"/>\n        <rect x=\"24\" y=\"261.0\" width=\"305\" height=\"39\" rx=\"3\" fill=\"#101820\" stroke=\"#5c6e7a\" stroke-width=\"1.6\"/>\n        <rect x=\"30\" y=\"266.0\" width=\"293\" height=\"7\" rx=\"1\" fill=\"#354754\" stroke=\"none\" stroke-width=\"1\"/>\n        <path d=\"M 35 289.0 H 319\" fill=\"none\" stroke=\"#38BDF8\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 42 275.0 v7\" fill=\"none\" stroke=\"#52616d\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 51 275.0 v7\" fill=\"none\" stroke=\"#52616d\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 60 275.0 v7\" fill=\"none\" stroke=\"#52616d\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 69 275.0 v7\" fill=\"none\" stroke=\"#52616d\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 78 275.0 v7\" fill=\"none\" stroke=\"#52616d\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <path d=\"M 87 275.0 v7\" fill=\"none\" stroke=\"#52616d\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <rect x=\"10\" y=\"352.35\" width=\"400\" height=\"72.65\" rx=\"2\" fill=\"#202c36\" stroke=\"#435460\" stroke-width=\"1\"/>\n        <rect x=\"25\" y=\"368.35\" width=\"368\" height=\"10\" rx=\"1\" fill=\"url(#topMesh)\" stroke=\"none\" stroke-width=\"1\"/>\n        <path d=\"M 12 352.35 H 408\" fill=\"none\" stroke=\"#687985\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n        <rect x=\"10\" y=\"10\" width=\"400\" height=\"342.35\" rx=\"2\" fill=\"url(#glass)\" stroke=\"none\" stroke-width=\"1\"/>\n        <path d=\"M 14 14 H 406 L 14 208.79999999999998 Z\" fill=\"#a3d8f4\" opacity=\".035\"/>\n        <circle cx=\"17\" cy=\"17\" r=\"2\" fill=\"#81919e\" stroke=\"none\" stroke-width=\"1\"/>\n        <circle cx=\"17\" cy=\"418\" r=\"2\" fill=\"#81919e\" stroke=\"none\" stroke-width=\"1\"/>\n        <circle cx=\"403\" cy=\"17\" r=\"2\" fill=\"#81919e\" stroke=\"none\" stroke-width=\"1\"/>\n        <circle cx=\"403\" cy=\"418\" r=\"2\" fill=\"#81919e\" stroke=\"none\" stroke-width=\"1\"/>\n    </g>\n    <g transform=\"matrix(0.59517 -0.10460 0.00000 0.73593 330.69297 134.76688)\">\n        <rect x=\"9\" y=\"9\" width=\"207\" height=\"417\" rx=\"3\" fill=\"#111a22\" stroke=\"#52636f\" stroke-width=\"1.4\"/>\n        <g transform=\"translate(112.5 90.5) scale(1.2000)\">\n            <rect x=\"-50\" y=\"-50\" width=\"100\" height=\"100\" rx=\"8\" fill=\"#121b23\" stroke=\"#384955\" stroke-width=\"1.5\"/>\n            <circle cx=\"0\" cy=\"0\" r=\"45\" fill=\"#0b1118\" stroke=\"#475764\" stroke-width=\"2\"/>\n            <circle cx=\"0\" cy=\"0\" r=\"42\" fill=\"none\" stroke=\"#38BDF8\" stroke-width=\"2.2\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(0.000)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(51.429)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(102.857)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(154.286)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(205.714)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(257.143)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(308.571)\"/>\n            <circle cx=\"0\" cy=\"0\" r=\"10\" fill=\"#101820\" stroke=\"#71828e\" stroke-width=\"1.5\"/>\n            <circle cx=\"-43\" cy=\"-43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n            <circle cx=\"-43\" cy=\"43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n            <circle cx=\"43\" cy=\"-43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n            <circle cx=\"43\" cy=\"43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n        </g>\n        <g transform=\"translate(112.5 217.5) scale(1.2000)\">\n            <rect x=\"-50\" y=\"-50\" width=\"100\" height=\"100\" rx=\"8\" fill=\"#121b23\" stroke=\"#384955\" stroke-width=\"1.5\"/>\n            <circle cx=\"0\" cy=\"0\" r=\"45\" fill=\"#0b1118\" stroke=\"#475764\" stroke-width=\"2\"/>\n            <circle cx=\"0\" cy=\"0\" r=\"42\" fill=\"none\" stroke=\"#38BDF8\" stroke-width=\"2.2\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(0.000)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(51.429)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(102.857)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(154.286)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(205.714)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(257.143)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(308.571)\"/>\n            <circle cx=\"0\" cy=\"0\" r=\"10\" fill=\"#101820\" stroke=\"#71828e\" stroke-width=\"1.5\"/>\n            <circle cx=\"-43\" cy=\"-43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n            <circle cx=\"-43\" cy=\"43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n            <circle cx=\"43\" cy=\"-43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n            <circle cx=\"43\" cy=\"43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n        </g>\n        <g transform=\"translate(112.5 344.5) scale(1.2000)\">\n            <rect x=\"-50\" y=\"-50\" width=\"100\" height=\"100\" rx=\"8\" fill=\"#121b23\" stroke=\"#384955\" stroke-width=\"1.5\"/>\n            <circle cx=\"0\" cy=\"0\" r=\"45\" fill=\"#0b1118\" stroke=\"#475764\" stroke-width=\"2\"/>\n            <circle cx=\"0\" cy=\"0\" r=\"42\" fill=\"none\" stroke=\"#38BDF8\" stroke-width=\"2.2\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(0.000)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(51.429)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(102.857)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(154.286)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(205.714)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(257.143)\"/>\n            <path d=\"M -3,-12 C -10,-18 -19,-29 -14,-39 Q -4,-44 8,-39 C 12,-28 8,-19 3,-12 Z\" fill=\"#566774\" transform=\"rotate(308.571)\"/>\n            <circle cx=\"0\" cy=\"0\" r=\"10\" fill=\"#101820\" stroke=\"#71828e\" stroke-width=\"1.5\"/>\n            <circle cx=\"-43\" cy=\"-43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n            <circle cx=\"-43\" cy=\"43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n            <circle cx=\"43\" cy=\"-43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n            <circle cx=\"43\" cy=\"43\" r=\"1.6\" fill=\"#8997a1\" stroke=\"none\" stroke-width=\"1\"/>\n        </g>\n        <rect x=\"18\" y=\"18\" width=\"189\" height=\"399\" rx=\"4\" fill=\"url(#glass)\" stroke=\"#657b89\" stroke-width=\"1.2\"/>\n        <rect x=\"95.5\" y=\"411\" width=\"34\" height=\"3\" rx=\"1\" fill=\"#637583\" stroke=\"none\" stroke-width=\"1\"/>\n    </g>\n    <path d=\"M 135.39,78.54 L 330.69,134.77 L 464.61,111.23\" fill=\"none\" stroke=\"#52636f\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n    <path d=\"M 135.39,398.66 L 330.69,454.89 L 464.61,431.36\" fill=\"none\" stroke=\"#52636f\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>\n",
    "assets/icons/cpu.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"#38bdf8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\" viewBox=\"0 0 24 24\">\n    <rect height=\"12\" rx=\"2\" width=\"12\" x=\"6\" y=\"6\"/>\n    <path d=\"M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4\"/>\n</svg>\n",
    "assets/icons/gpu.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"#38bdf8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\" viewBox=\"0 0 24 24\">\n    <rect height=\"12\" rx=\"2\" width=\"18\" x=\"3\" y=\"6\"/>\n    <circle cx=\"9\" cy=\"12\" r=\"3\"/>\n    <circle cx=\"16\" cy=\"12\" r=\"3\"/>\n    <path d=\"M3 3v18m5-3v2h8v-2\"/>\n</svg>\n",
    "assets/icons/motherboard.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"#38bdf8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\" viewBox=\"0 0 24 24\">\n    <rect height=\"18\" rx=\"2\" width=\"18\" x=\"3\" y=\"3\"/>\n    <rect height=\"7\" width=\"7\" x=\"6\" y=\"6\"/>\n    <path d=\"M16 6v8m2-8v8M6 17h12\"/>\n</svg>\n",
    "assets/icons/ram.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"#38bdf8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\" viewBox=\"0 0 24 24\">\n    <rect height=\"10\" rx=\"1\" width=\"20\" x=\"2\" y=\"7\"/>\n    <path d=\"M6 10v4m4-4v4m4-4v4m4-4v4M5 17v3m4-3v3m6-3v3m4-3v3\"/>\n</svg>\n",
    "assets/icons/storage.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"#38bdf8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\" viewBox=\"0 0 24 24\">\n    <rect height=\"12\" rx=\"2\" width=\"18\" x=\"3\" y=\"7\"/>\n    <path d=\"M3 13h18m-4 3h1m-5 0h1\"/>\n</svg>\n",
    "assets/icons/psu.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"#38bdf8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\" viewBox=\"0 0 24 24\">\n    <rect height=\"14\" rx=\"2\" width=\"18\" x=\"3\" y=\"5\"/>\n    <circle cx=\"9\" cy=\"12\" r=\"4\"/>\n    <path d=\"M9 8v8m-4-4h8m4-3h2m-2 6h2\"/>\n</svg>\n",
    "assets/icons/case.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"#38bdf8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\" viewBox=\"0 0 24 24\">\n    <rect height=\"19\" rx=\"2\" width=\"16\" x=\"4\" y=\"2\"/>\n    <path d=\"M14 2v19M6 21v1m12-1v1M16 5h2\"/>\n    <circle cx=\"17\" cy=\"9\" r=\"1.5\"/>\n    <circle cx=\"17\" cy=\"15\" r=\"1.5\"/>\n    <rect height=\"5\" rx=\"0.5\" width=\"4\" x=\"7\" y=\"5\"/>\n    <path d=\"M6.5 14h5m-5 2h5\"/>\n</svg>\n",
    "assets/icons/cooler.svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" fill=\"none\" stroke=\"#38bdf8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.4\" viewBox=\"0 0 24 24\">\n    <rect height=\"16\" rx=\"1.5\" width=\"12\" x=\"6\" y=\"2\"/>\n    <path d=\"M6 5H3m3 4H3m3 4H3m3 4H3M18 5h3m-3 4h3m-3 4h3m-3 4h3\"/>\n    <circle cx=\"12\" cy=\"10\" r=\"5\"/>\n    <circle cx=\"12\" cy=\"10\" r=\"1\"/>\n    <path d=\"M12 9c-3-1-2-4 0-4m1 5c1-3 4-2 4 0m-5 1c3 1 2 4 0 4m-1-5c-1 3-4 2-4 0M9 18v3m6-3v3M6 22h12\"/>\n</svg>\n"
};
