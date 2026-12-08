const QRCode = require('qrcode');
const fs = require('fs');
const path = require('path');

// Demo user Aadhaar numbers
const users = [
    { name: "Neha Sharma", aadhaar: "111122223333" },
    { name: "Rahul Verma", aadhaar: "222233334444" },
    { name: "Priya Patel", aadhaar: "333344445555" },
    { name: "Amit Kumar", aadhaar: "444455556666" },
    { name: "Anjali Singh", aadhaar: "555566667777" },
    { name: "Vikram Rao", aadhaar: "666677778888" },
    { name: "Divya Gupta", aadhaar: "777788889999" },
    { name: "Rohan Desai", aadhaar: "888899990000" },
    { name: "Sakshi Nair", aadhaar: "999900001111" },
    { name: "Arjun Malhotra", aadhaar: "101010101010" }
];

// Create barcodes directory if it doesn't exist
const barcodeDir = path.join(__dirname, 'frontend', 'barcodes');
if (!fs.existsSync(barcodeDir)) {
    fs.mkdirSync(barcodeDir, { recursive: true });
}

console.log('🎯 Generating QR Code images for demo users...\n');

// Generate QR code for each user
async function generateBarcodes() {
    for (const user of users) {
        const filename = `${user.name.replace(/\s+/g, '_')}_${user.aadhaar}.png`;
        const filepath = path.join(barcodeDir, filename);

        try {
            // Generate QR code as PNG with custom options
            await QRCode.toFile(filepath, user.aadhaar, {
                color: {
                    dark: '#1e3c72',  // Dark blue to match app theme
                    light: '#FFFFFF'  // White background
                },
                width: 300,  // Higher resolution for better scanning
                errorCorrectionLevel: 'M',  // Medium error correction
                type: 'png',
                quality: 0.92,
                margin: 4,
                color: {
                    dark: '#1e3c72',
                    light: '#FFFFFF'
                }
            });

            console.log(`✅ Generated: ${filename}`);
            console.log(`   Aadhaar: ${user.aadhaar}`);
            console.log(`   Path: ${filepath}\n`);

        } catch (error) {
            console.error(`❌ Error generating QR code for ${user.name}:`, error);
        }
    }

    console.log('🎉 All QR code images generated successfully!');
    console.log(`📁 Images saved in: ${barcodeDir}`);
    console.log('\n💡 You can now use these PNG files for testing the QR login feature.');
}

// Run the generation
generateBarcodes().catch(console.error);