const getRandomNumber = (maxNumber) => Math.floor(Math.random() * maxNumber);

const EVStationData = [
    {
        "name": "GreenCharge Station 1",
        "location": {
            "address": "123 Main Street",
            "city": "Los Angeles",
            "zip_code": "90001",
        },
        "distance_km": 2.5,
        "availability": (() => {
            const totalSlots = 10;
            const availableSlots = getRandomNumber(totalSlots + 1);
            return { total_slots: totalSlots, available_slots: availableSlots };
        })(),
        "details": {
            "charger_types": ["Level 2", "DC Fast Charging"],
            "number_of_ports": 8,
            "charging_speed_kW": 150,
            "pricing": {
                "per_kWh": 0.25,
                "time_based": "0.10 per minute"
            },
            "operating_hours": "24/7",
            "amenities": ["WiFi", "Restrooms", "Cafe nearby"]
        },
        "real_time_status": (() => {
            const occupiedSlots = 10 - getRandomNumber(10 + 1);
            return {
                occupied_slots: occupiedSlots,
                estimated_wait_time: `${getRandomNumber(20)} minutes`,
                status: "Active"
            };
        })()
    },
    {
        "name": "PowerUp Station 2",
        "location": {
            "address": "456 Electric Ave",
            "city": "San Francisco",
            "zip_code": "94105"
        },
        "distance_km": 5.2,
        "availability": (() => {
            const totalSlots = 12;
            const availableSlots = getRandomNumber(totalSlots + 1);
            return { total_slots: totalSlots, available_slots: availableSlots };
        })(),
        "details": {
            "charger_types": ["Level 1", "Level 2"],
            "number_of_ports": 12,
            "charging_speed_kW": 50,
            "pricing": {
                "per_kWh": 0.30,
                "time_based": "0.12 per minute"
            },
            "operating_hours": "6 AM - 10 PM",
            "amenities": ["Restrooms", "Shopping nearby"]
        },
        "real_time_status": (() => {
            const occupiedSlots = 12 - getRandomNumber(12 + 1);
            return {
                occupied_slots: occupiedSlots,
                estimated_wait_time: `${getRandomNumber(15)} minutes`,
                status: "Active"
            };
        })()
    },
    {
        "name": "EcoCharge Hub 3",
        "location": {
            "address": "789 Greenway Blvd",
            "city": "New York",
            "zip_code": "10001"
        },
        "distance_km": 3.8,
        "availability": (() => {
            const totalSlots = 15;
            const availableSlots = getRandomNumber(totalSlots + 1);
            return { total_slots: totalSlots, available_slots: availableSlots };
        })(),
        "details": {
            "charger_types": ["DC Fast Charging"],
            "number_of_ports": 10,
            "charging_speed_kW": 200,
            "pricing": {
                "per_kWh": 0.40,
                "time_based": "0.15 per minute"
            },
            "operating_hours": "24/7",
            "amenities": ["WiFi", "Lounge", "Food Court"]
        },
        "real_time_status": (() => {
            const occupiedSlots = 15 - getRandomNumber(15 + 1);
            return {
                occupied_slots: occupiedSlots,
                estimated_wait_time: `${getRandomNumber(20)} minutes`,
                status: "Active"
            };
        })()
    },
    {
        "name": "QuickCharge Point 4",
        "location": {
            "address": "101 Fast Lane",
            "city": "Chicago",
            "zip_code": "60601"
        },
        "distance_km": 1.2,
        "availability": (() => {
            const totalSlots = 8;
            const availableSlots = getRandomNumber(totalSlots + 1);
            return { total_slots: totalSlots, available_slots: availableSlots };
        })(),
        "details": {
            "charger_types": ["Level 2"],
            "number_of_ports": 6,
            "charging_speed_kW": 75,
            "pricing": {
                "per_kWh": 0.22,
                "time_based": "0.08 per minute"
            },
            "operating_hours": "5 AM - 11 PM",
            "amenities": ["Parking", "Shopping Center"]
        },
        "real_time_status": (() => {
            const occupiedSlots = 8 - getRandomNumber(8 + 1);
            return {
                occupied_slots: occupiedSlots,
                estimated_wait_time: `${getRandomNumber(10)} minutes`,
                status: "Active"
            };
        })()
    },
    {
        "name": "ChargeMax Station 5",
        "location": {
            "address": "202 Power Drive",
            "city": "Seattle",
            "zip_code": "98101"
        },
        "distance_km": 4.5,
        "availability": (() => {
            const totalSlots = 20;
            const availableSlots = getRandomNumber(totalSlots + 1);
            return { total_slots: totalSlots, available_slots: availableSlots };
        })(),
        "details": {
            "charger_types": ["Level 1", "Level 2", "DC Fast Charging"],
            "number_of_ports": 20,
            "charging_speed_kW": 250,
            "pricing": {
                "per_kWh": 0.35,
                "time_based": "0.13 per minute"
            },
            "operating_hours": "24/7",
            "amenities": ["WiFi", "Restrooms", "EV Service Center"]
        },
        "real_time_status": (() => {
            const occupiedSlots = 20 - getRandomNumber(20 + 1);
            return {
                occupied_slots: occupiedSlots,
                estimated_wait_time: `${getRandomNumber(15)} minutes`,
                status: "Active"
            };
        })()
    }, {
        "name": "GreenCharge Station 1",
        "location": {
            "address": "123 Main Street",
            "city": "Los Angeles",
            "zip_code": "90001"
        },
        "distance_km": 2.5,
        "availability": (() => {
            const totalSlots = 10;
            const availableSlots = getRandomNumber(totalSlots + 1);
            return { total_slots: totalSlots, available_slots: availableSlots };
        })(),
        "details": {
            "charger_types": ["Level 2", "DC Fast Charging"],
            "number_of_ports": 8,
            "charging_speed_kW": 150,
            "pricing": {
                "per_kWh": 0.25,
                "time_based": "0.10 per minute"
            },
            "operating_hours": "24/7",
            "amenities": ["WiFi", "Restrooms", "Cafe nearby"]
        },
        "real_time_status": (() => {
            const occupiedSlots = 10 - getRandomNumber(10 + 1);
            return {
                occupied_slots: occupiedSlots,
                estimated_wait_time: `${getRandomNumber(20)} minutes`,
                status: "Active"
            };
        })()
    },
    {
        "name": "PowerUp Station 2",
        "location": {
            "address": "456 Electric Ave",
            "city": "San Francisco",
            "zip_code": "94105"
        },
        "distance_km": 5.2,
        "availability": (() => {
            const totalSlots = 12;
            const availableSlots = getRandomNumber(totalSlots + 1);
            return { total_slots: totalSlots, available_slots: availableSlots };
        })(),
        "details": {
            "charger_types": ["Level 1", "Level 2"],
            "number_of_ports": 12,
            "charging_speed_kW": 50,
            "pricing": {
                "per_kWh": 0.30,
                "time_based": "0.12 per minute"
            },
            "operating_hours": "6 AM - 10 PM",
            "amenities": ["Restrooms", "Shopping nearby"]
        },
        "real_time_status": (() => {
            const occupiedSlots = 12 - getRandomNumber(12 + 1);
            return {
                occupied_slots: occupiedSlots,
                estimated_wait_time: `${getRandomNumber(15)} minutes`,
                status: "Active"
            };
        })()
    },
    {
        "name": "EcoCharge Hub 3",
        "location": {
            "address": "789 Greenway Blvd",
            "city": "New York",
            "zip_code": "10001"
        },
        "distance_km": 3.8,
        "availability": (() => {
            const totalSlots = 15;
            const availableSlots = getRandomNumber(totalSlots + 1);
            return { total_slots: totalSlots, available_slots: availableSlots };
        })(),
        "details": {
            "charger_types": ["DC Fast Charging"],
            "number_of_ports": 10,
            "charging_speed_kW": 200,
            "pricing": {
                "per_kWh": 0.40,
                "time_based": "0.15 per minute"
            },
            "operating_hours": "24/7",
            "amenities": ["WiFi", "Lounge", "Food Court"]
        },
        "real_time_status": (() => {
            const occupiedSlots = 15 - getRandomNumber(15 + 1);
            return {
                occupied_slots: occupiedSlots,
                estimated_wait_time: `${getRandomNumber(20)} minutes`,
                status: "Active"
            };
        })()
    },
    {
        "name": "QuickCharge Point 4",
        "location": {
            "address": "101 Fast Lane",
            "city": "Chicago",
            "zip_code": "60601"
        },
        "distance_km": 1.2,
        "availability": (() => {
            const totalSlots = 8;
            const availableSlots = getRandomNumber(totalSlots + 1);
            return { total_slots: totalSlots, available_slots: availableSlots };
        })(),
        "details": {
            "charger_types": ["Level 2"],
            "number_of_ports": 6,
            "charging_speed_kW": 75,
            "pricing": {
                "per_kWh": 0.22,
                "time_based": "0.08 per minute"
            },
            "operating_hours": "5 AM - 11 PM",
            "amenities": ["Parking", "Shopping Center"]
        },
        "real_time_status": (() => {
            const occupiedSlots = 8 - getRandomNumber(8 + 1);
            return {
                occupied_slots: occupiedSlots,
                estimated_wait_time: `${getRandomNumber(10)} minutes`,
                status: "Active"
            };
        })()
    },
    {
        "name": "ChargeMax Station 5",
        "location": {
            "address": "202 Power Drive",
            "city": "Seattle",
            "zip_code": "98101"
        },
        "distance_km": 4.5,
        "availability": (() => {
            const totalSlots = 20;
            const availableSlots = getRandomNumber(totalSlots + 1);
            return { total_slots: totalSlots, available_slots: availableSlots };
        })(),
        "details": {
            "charger_types": ["Level 1", "Level 2", "DC Fast Charging"],
            "number_of_ports": 20,
            "charging_speed_kW": 250,
            "pricing": {
                "per_kWh": 0.35,
                "time_based": "0.13 per minute"
            },
            "operating_hours": "24/7",
            "amenities": ["WiFi", "Restrooms", "EV Service Center"]
        },
        "real_time_status": (() => {
            const occupiedSlots = 20 - getRandomNumber(20 + 1);
            return {
                occupied_slots: occupiedSlots,
                estimated_wait_time: `${getRandomNumber(15)} minutes`,
                status: "Active"
            };
        })()
    }, {
        "name": "GreenCharge Station 1",
        "location": {
            "address": "123 Main Street",
            "city": "Los Angeles",
            "zip_code": "90001"
        },
        "distance_km": 2.5,
        "availability": (() => {
            const totalSlots = 10;
            const availableSlots = getRandomNumber(totalSlots + 1);
            return { total_slots: totalSlots, available_slots: availableSlots };
        })(),
        "details": {
            "charger_types": ["Level 2", "DC Fast Charging"],
            "number_of_ports": 8,
            "charging_speed_kW": 150,
            "pricing": {
                "per_kWh": 0.25,
                "time_based": "0.10 per minute"
            },
            "operating_hours": "24/7",
            "amenities": ["WiFi", "Restrooms", "Cafe nearby"]
        },
        "real_time_status": (() => {
            const occupiedSlots = 10 - getRandomNumber(10 + 1);
            return {
                occupied_slots: occupiedSlots,
                estimated_wait_time: `${getRandomNumber(20)} minutes`,
                status: "Active"
            };
        })()
    },
    {
        "name": "PowerUp Station 2",
        "location": {
            "address": "456 Electric Ave",
            "city": "San Francisco",
            "zip_code": "94105"
        },
        "distance_km": 5.2,
        "availability": (() => {
            const totalSlots = 12;
            const availableSlots = getRandomNumber(totalSlots + 1);
            return { total_slots: totalSlots, available_slots: availableSlots };
        })(),
        "details": {
            "charger_types": ["Level 1", "Level 2"],
            "number_of_ports": 12,
            "charging_speed_kW": 50,
            "pricing": {
                "per_kWh": 0.30,
                "time_based": "0.12 per minute"
            },
            "operating_hours": "6 AM - 10 PM",
            "amenities": ["Restrooms", "Shopping nearby"]
        },
        "real_time_status": (() => {
            const occupiedSlots = 12 - getRandomNumber(12 + 1);
            return {
                occupied_slots: occupiedSlots,
                estimated_wait_time: `${getRandomNumber(15)} minutes`,
                status: "Active"
            };
        })()
    },
    {
        "name": "EcoCharge Hub 3",
        "location": {
            "address": "789 Greenway Blvd",
            "city": "New York",
            "zip_code": "10001"
        },
        "distance_km": 3.8,
        "availability": (() => {
            const totalSlots = 15;
            const availableSlots = getRandomNumber(totalSlots + 1);
            return { total_slots: totalSlots, available_slots: availableSlots };
        })(),
        "details": {
            "charger_types": ["DC Fast Charging"],
            "number_of_ports": 10,
            "charging_speed_kW": 200,
            "pricing": {
                "per_kWh": 0.40,
                "time_based": "0.15 per minute"
            },
            "operating_hours": "24/7",
            "amenities": ["WiFi", "Lounge", "Food Court"]
        },
        "real_time_status": (() => {
            const occupiedSlots = 15 - getRandomNumber(15 + 1);
            return {
                occupied_slots: occupiedSlots,
                estimated_wait_time: `${getRandomNumber(20)} minutes`,
                status: "Active"
            };
        })()
    },
    {
        "name": "QuickCharge Point 4",
        "location": {
            "address": "101 Fast Lane",
            "city": "Chicago",
            "zip_code": "60601"
        },
        "distance_km": 1.2,
        "availability": (() => {
            const totalSlots = 8;
            const availableSlots = getRandomNumber(totalSlots + 1);
            return { total_slots: totalSlots, available_slots: availableSlots };
        })(),
        "details": {
            "charger_types": ["Level 2"],
            "number_of_ports": 6,
            "charging_speed_kW": 75,
            "pricing": {
                "per_kWh": 0.22,
                "time_based": "0.08 per minute"
            },
            "operating_hours": "5 AM - 11 PM",
            "amenities": ["Parking", "Shopping Center"]
        },
        "real_time_status": (() => {
            const occupiedSlots = 8 - getRandomNumber(8 + 1);
            return {
                occupied_slots: occupiedSlots,
                estimated_wait_time: `${getRandomNumber(10)} minutes`,
                status: "Active"
            };
        })()
    },
    {
        "name": "ChargeMax Station 5",
        "location": {
            "address": "202 Power Drive",
            "city": "Seattle",
            "zip_code": "98101"
        },
        "distance_km": 4.5,
        "availability": (() => {
            const totalSlots = 20;
            const availableSlots = getRandomNumber(totalSlots + 1);
            return { total_slots: totalSlots, available_slots: availableSlots };
        })(),
        "details": {
            "charger_types": ["Level 1", "Level 2", "DC Fast Charging"],
            "number_of_ports": 20,
            "charging_speed_kW": 250,
            "pricing": {
                "per_kWh": 0.35,
                "time_based": "0.13 per minute"
            },
            "operating_hours": "24/7",
            "amenities": ["WiFi", "Restrooms", "EV Service Center"]
        },
        "real_time_status": (() => {
            const occupiedSlots = 20 - getRandomNumber(20 + 1);
            return {
                occupied_slots: occupiedSlots,
                estimated_wait_time: `${getRandomNumber(15)} minutes`,
                status: "Active"
            };
        })()
    }, {
        "name": "PowerUp Station 2",
        "location": {
            "address": "456 Electric Ave",
            "city": "San Francisco",
            "zip_code": "94105"
        },
        "distance_km": 5.2,
        "availability": (() => {
            const totalSlots = 12;
            const availableSlots = getRandomNumber(totalSlots + 1);
            return { total_slots: totalSlots, available_slots: availableSlots };
        })(),
        "details": {
            "charger_types": ["Level 1", "Level 2"],
            "number_of_ports": 12,
            "charging_speed_kW": 50,
            "pricing": {
                "per_kWh": 0.30,
                "time_based": "0.12 per minute"
            },
            "operating_hours": "6 AM - 10 PM",
            "amenities": ["Restrooms", "Shopping nearby"]
        },
        "real_time_status": (() => {
            const occupiedSlots = 12 - getRandomNumber(12 + 1);
            return {
                occupied_slots: occupiedSlots,
                estimated_wait_time: `${getRandomNumber(15)} minutes`,
                status: "Active"
            };
        })()
    },
    {
        "name": "EcoCharge Hub 3",
        "location": {
            "address": "789 Greenway Blvd",
            "city": "New York",
            "zip_code": "10001"
        },
        "distance_km": 3.8,
        "availability": (() => {
            const totalSlots = 15;
            const availableSlots = getRandomNumber(totalSlots + 1);
            return { total_slots: totalSlots, available_slots: availableSlots };
        })(),
        "details": {
            "charger_types": ["DC Fast Charging"],
            "number_of_ports": 10,
            "charging_speed_kW": 200,
            "pricing": {
                "per_kWh": 0.40,
                "time_based": "0.15 per minute"
            },
            "operating_hours": "24/7",
            "amenities": ["WiFi", "Lounge", "Food Court"]
        },
        "real_time_status": (() => {
            const occupiedSlots = 15 - getRandomNumber(15 + 1);
            return {
                occupied_slots: occupiedSlots,
                estimated_wait_time: `${getRandomNumber(20)} minutes`,
                status: "Active"
            };
        })()
    },
    {
        "name": "QuickCharge Point 4",
        "location": {
            "address": "101 Fast Lane",
            "city": "Chicago",
            "zip_code": "60601"
        },
        "distance_km": 1.2,
        "availability": (() => {
            const totalSlots = 8;
            const availableSlots = getRandomNumber(totalSlots + 1);
            return { total_slots: totalSlots, available_slots: availableSlots };
        })(),
        "details": {
            "charger_types": ["Level 2"],
            "number_of_ports": 6,
            "charging_speed_kW": 75,
            "pricing": {
                "per_kWh": 0.22,
                "time_based": "0.08 per minute"
            },
            "operating_hours": "5 AM - 11 PM",
            "amenities": ["Parking", "Shopping Center"]
        },
        "real_time_status": (() => {
            const occupiedSlots = 8 - getRandomNumber(8 + 1);
            return {
                occupied_slots: occupiedSlots,
                estimated_wait_time: `${getRandomNumber(10)} minutes`,
                status: "Active"
            };
        })()
    },
    {
        "name": "ChargeMax Station 5",
        "location": {
            "address": "202 Power Drive",
            "city": "Seattle",
            "zip_code": "98101"
        },
        "distance_km": 4.5,
        "availability": (() => {
            const totalSlots = 20;
            const availableSlots = getRandomNumber(totalSlots + 1);
            return { total_slots: totalSlots, available_slots: availableSlots };
        })(),
        "details": {
            "charger_types": ["Level 1", "Level 2", "DC Fast Charging"],
            "number_of_ports": 20,
            "charging_speed_kW": 250,
            "pricing": {
                "per_kWh": 0.35,
                "time_based": "0.13 per minute"
            },
            "operating_hours": "24/7",
            "amenities": ["WiFi", "Restrooms", "EV Service Center"]
        },
        "real_time_status": (() => {
            const occupiedSlots = 20 - getRandomNumber(20 + 1);
            return {
                occupied_slots: occupiedSlots,
                estimated_wait_time: `${getRandomNumber(15)} minutes`,
                status: "Active"
            };
        })()
    }, {
        "name": "PowerUp Station 2",
        "location": {
            "address": "456 Electric Ave",
            "city": "San Francisco",
            "zip_code": "94105"
        },
        "distance_km": 5.2,
        "availability": (() => {
            const totalSlots = 12;
            const availableSlots = getRandomNumber(totalSlots + 1);
            return { total_slots: totalSlots, available_slots: availableSlots };
        })(),
        "details": {
            "charger_types": ["Level 1", "Level 2"],
            "number_of_ports": 12,
            "charging_speed_kW": 50,
            "pricing": {
                "per_kWh": 0.30,
                "time_based": "0.12 per minute"
            },
            "operating_hours": "6 AM - 10 PM",
            "amenities": ["Restrooms", "Shopping nearby"]
        },
        "real_time_status": (() => {
            const occupiedSlots = 12 - getRandomNumber(12 + 1);
            return {
                occupied_slots: occupiedSlots,
                estimated_wait_time: `${getRandomNumber(15)} minutes`,
                status: "Active"
            };
        })()
    },
    {
        "name": "EcoCharge Hub 3",
        "location": {
            "address": "789 Greenway Blvd",
            "city": "New York",
            "zip_code": "10001"
        },
        "distance_km": 3.8,
        "availability": (() => {
            const totalSlots = 15;
            const availableSlots = getRandomNumber(totalSlots + 1);
            return { total_slots: totalSlots, available_slots: availableSlots };
        })(),
        "details": {
            "charger_types": ["DC Fast Charging"],
            "number_of_ports": 10,
            "charging_speed_kW": 200,
            "pricing": {
                "per_kWh": 0.40,
                "time_based": "0.15 per minute"
            },
            "operating_hours": "24/7",
            "amenities": ["WiFi", "Lounge", "Food Court"]
        },
        "real_time_status": (() => {
            const occupiedSlots = 15 - getRandomNumber(15 + 1);
            return {
                occupied_slots: occupiedSlots,
                estimated_wait_time: `${getRandomNumber(20)} minutes`,
                status: "Active"
            };
        })()
    },
    {
        "name": "QuickCharge Point 4",
        "location": {
            "address": "101 Fast Lane",
            "city": "Chicago",
            "zip_code": "60601"
        },
        "distance_km": 1.2,
        "availability": (() => {
            const totalSlots = 8;
            const availableSlots = getRandomNumber(totalSlots + 1);
            return { total_slots: totalSlots, available_slots: availableSlots };
        })(),
        "details": {
            "charger_types": ["Level 2"],
            "number_of_ports": 6,
            "charging_speed_kW": 75,
            "pricing": {
                "per_kWh": 0.22,
                "time_based": "0.08 per minute"
            },
            "operating_hours": "5 AM - 11 PM",
            "amenities": ["Parking", "Shopping Center"]
        },
        "real_time_status": (() => {
            const occupiedSlots = 8 - getRandomNumber(8 + 1);
            return {
                occupied_slots: occupiedSlots,
                estimated_wait_time: `${getRandomNumber(10)} minutes`,
                status: "Active"
            };
        })()
    },
    {
        "name": "ChargeMax Station 5",
        "location": {
            "address": "202 Power Drive",
            "city": "Seattle",
            "zip_code": "98101"
        },
        "distance_km": 4.5,
        "availability": (() => {
            const totalSlots = 20;
            const availableSlots = getRandomNumber(totalSlots + 1);
            return { total_slots: totalSlots, available_slots: availableSlots };
        })(),
        "details": {
            "charger_types": ["Level 1", "Level 2", "DC Fast Charging"],
            "number_of_ports": 20,
            "charging_speed_kW": 250,
            "pricing": {
                "per_kWh": 0.35,
                "time_based": "0.13 per minute"
            },
            "operating_hours": "24/7",
            "amenities": ["WiFi", "Restrooms", "EV Service Center"]
        },
        "real_time_status": (() => {
            const occupiedSlots = 20 - getRandomNumber(20 + 1);
            return {
                occupied_slots: occupiedSlots,
                estimated_wait_time: `${getRandomNumber(15)} minutes`,
                status: "Active"
            };
        })()
    },
];

export default EVStationData;
