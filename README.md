# ABHA Health Portal

A comprehensive web-based health record management system developed as a Database Management System project.

## 🚀 Features

- **User Authentication**: Secure login with Aadhaar number and password
- **QR Code Login**: Contactless authentication using QR code scanning
- **Medical Records Management**: View, add, and manage patient medical history
- **Doctor Directory**: Comprehensive database of healthcare providers
- **Hospital Information**: Details of healthcare facilities across cities
- **Disease Database**: Treatment and prevention information for various conditions
- **Responsive Design**: Mobile-friendly web interface

## 🛠️ Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **SQLite3** - Database management
- **CORS** - Cross-origin resource sharing

### Frontend
- **HTML5** - Markup language
- **CSS3** - Styling and responsive design
- **JavaScript (ES6+)** - Client-side scripting
- **Html5Qrcode** - QR code scanning library

## 📁 Project Structure

```
ABHA Health Portal/
├── backend/
│   ├── server.js          # Main Express server
│   ├── db.js             # Database connection and queries
│   └── routes/
│       ├── auth.js       # Authentication endpoints
│       ├── records.js    # Medical records API
│       ├── doctors.js    # Doctor information API
│       ├── hospitals.js  # Hospital information API
│       └── diseases.js   # Disease database API
├── frontend/
│   ├── index.html        # Login and registration page
│   ├── home.html         # Patient dashboard
│   ├── doctor.html       # Doctor information page
│   ├── hospital.html     # Hospital information page
│   ├── disease.html      # Disease information page
│   ├── script.js         # Frontend JavaScript logic
│   ├── style.css         # CSS styling
│   ├── barcodes.html     # QR code display page
│   └── barcode_images.html # Static barcode images
├── barcodes/             # Generated QR code PNG images
├── database.sql          # Database schema and demo data
├── generate_barcodes.js  # QR code generation script
├── package.json          # Node.js dependencies
└── README.md            # Project documentation
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm (Node Package Manager)
- Modern web browser with camera support

### Installation Steps

1. **Clone or Download the Project**
   ```bash
   cd "C:\Users\nehac\Desktop\DBMS ABHA Project"
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Initialize Database**
   ```bash
   node initdb.js
   ```

4. **Generate QR Codes (Optional)**
   ```bash
   node generate_barcodes.js
   ```

5. **Start the Server**
   ```bash
   npm start
   ```

6. **Access the Application**
   - Open browser and navigate to: `http://localhost:5000`
   - Use demo credentials or register new account

## 👥 Demo Users

The system comes pre-loaded with 10 demo users for testing:

| Name | Aadhaar Number | Password |
|------|----------------|----------|
| Neha Sharma | 111122223333 | 1234 |
| Rahul Verma | 222233334444 | 1234 |
| Priya Patel | 333344445555 | 1234 |
| Amit Kumar | 444455556666 | 1234 |
| Anjali Singh | 555566667777 | 1234 |
| Vikram Rao | 666677778888 | 1234 |
| Divya Gupta | 777788889999 | 1234 |
| Rohan Desai | 888899990000 | 1234 |
| Sakshi Nair | 999900001111 | 1234 |
| Arjun Malhotra | 101010101010 | 1234 |

## 🔐 Login Methods

### Method 1: Manual Login
1. Go to `http://localhost:5000`
2. Click "Sign In"
3. Enter Aadhaar number and password (1234)
4. Click "Login"

### Method 2: QR Code Login
1. Go to `http://localhost:5000`
2. Click "Sign In"
3. Allow camera permission
4. Point camera at a QR code (from barcodes.html or printed images)
5. System automatically logs in and redirects to dashboard

## 📊 Database Schema

### Tables
- **users**: User accounts and authentication
- **doctors**: Healthcare provider information
- **hospitals**: Medical facility details
- **diseases**: Health condition database
- **medical_records**: Patient treatment history

### Relationships
- Users have multiple medical records
- Each record links to one doctor, hospital, and disease
- Doctors and hospitals are independent entities

## 🔒 Security Features

- Input validation and sanitization
- SQL injection prevention
- CORS protection
- Secure password handling
- QR code-based authentication
- Session management

## 📱 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login

### Data Access
- `GET /api/records` - Get medical records
- `GET /api/doctors` - Get doctor information
- `GET /api/hospitals` - Get hospital information
- `GET /api/diseases` - Get disease information

## 🧪 Testing

### Test the QR Login
1. Visit `http://localhost:5000/barcodes.html`
2. Print or save QR codes
3. Use them to test the scanning functionality

### Manual Testing
- Register new users
- Login with different credentials
- Navigate through different sections
- Test responsive design on mobile devices

## 🚀 Deployment

For production deployment:
1. Migrate from SQLite to PostgreSQL
2. Implement proper session management
3. Add SSL/TLS certificates
4. Configure environment variables
5. Set up proper logging and monitoring

## 🤝 Contributing

This is an academic project. For improvements or modifications:
1. Fork the repository
2. Create a feature branch
3. Make changes and test thoroughly
4. Submit a pull request

## 📄 License

This project is developed for educational purposes as part of a Database Management System course.

## 📞 Support

For technical issues or questions:
- Check the troubleshooting section in the project report
- Review the source code comments
- Test with different browsers and devices

## 🙏 Acknowledgments

- Ayushman Bharat Health Account (ABHA) initiative
- Ministry of Health and Family Welfare, Government of India
- Open source community for the libraries and tools used

---

**Project Developed By:** [Your Name]  
**Course:** Bachelor of Technology in Computer Science and Engineering  
**Institution:** [Your College Name]  
**Academic Year:** [Year]