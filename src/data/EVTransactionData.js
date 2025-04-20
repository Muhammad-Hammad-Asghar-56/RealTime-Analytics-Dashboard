const generateRandomTransaction = () => {
    const transactionIds = [
        "0xA1B2C3D4E5",
        "0xF6G7H8I9J0",
        "0xK1L2M3N4O5",
        "0xP6Q7R8S9T0",
        "0xU1V2W3X4Y5"
    ];
    const chargingStations = [
        "ChargeMax Station 1",
        "FastCharge Station 3",
        "EcoCharge Station 7",
        "GreenVolt Station 5",
        "ChargeMax Station 9"
    ];
    const statuses = ["Completed", "Pending", "Failed"];
    const chargingSpeeds = ["Level 1", "Level 2", "DC Fast Charging"];
    const additionalServicesList = [["WiFi", "Lounge Access"], ["Restroom Access"], ["EV Maintenance"]];

    const randomAmount = (Math.random() * 0.5 + 0.1).toFixed(2); // Random ETH amount
    const randomKWh = Math.floor(Math.random() * 100) + 10; // Random kWh used
    const randomTimeSpent = `${Math.floor(Math.random() * 120) + 20} minutes`; // Random time
    const randomService = additionalServicesList[Math.floor(Math.random() * additionalServicesList.length)];
    const energyCost = (randomKWh * 0.3).toFixed(2); // Simulated energy cost per kWh
    const serviceFees = (Math.random() * 5).toFixed(2); // Random service fee
    const taxes = (Math.random() * 3).toFixed(2);
    const totalBill = (parseFloat(energyCost) + parseFloat(serviceFees) + parseFloat(taxes)).toFixed(2);

    return {
        transaction_id: transactionIds[Math.floor(Math.random() * transactionIds.length)],
        amount: randomAmount,
        timestamp: new Date().toISOString(),
        status: statuses[Math.floor(Math.random() * statuses.length)],
        wallet_address: `0x${Math.random().toString(16).substr(2, 10)}`,
        charging_station: chargingStations[Math.floor(Math.random() * chargingStations.length)],
        services_used: {
            charging_speed: chargingSpeeds[Math.floor(Math.random() * chargingSpeeds.length)],
            kWh_used: randomKWh,
            time_spent: randomTimeSpent,
            additional_services: randomService
        },
        billing_details: {
            energy_cost: `£${energyCost}`,
            service_fees: `£${serviceFees}`,
            taxes: `£${taxes}`,
            total_bill: `£${totalBill}`
        }
    };
};

export { generateRandomTransaction };
