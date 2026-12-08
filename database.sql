CREATE TABLE users (
    user_id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name VARCHAR(100),
    email VARCHAR(100),
    mobile VARCHAR(15),
    aadhaar_number VARCHAR(20) UNIQUE,
    password VARCHAR(100),
    abha_linked INTEGER DEFAULT 0
);

CREATE TABLE doctors (
    doctor_id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(100),
    age INTEGER,
    gender VARCHAR(10),
    specialization VARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(15)
);

CREATE TABLE hospitals (
    hospital_id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(100),
    location VARCHAR(200),
    city VARCHAR(50),
    email VARCHAR(100),
    phone VARCHAR(15)
);

CREATE TABLE diseases (
    disease_id INTEGER PRIMARY KEY AUTOINCREMENT,
    icd_code VARCHAR(20) UNIQUE,
    name VARCHAR(100),
    description TEXT,
    treatment TEXT,
    prevention TEXT
);

CREATE TABLE medical_records (
    record_id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INT REFERENCES users(user_id),
    doctor_id INT REFERENCES doctors(doctor_id),
    hospital_id INT REFERENCES hospitals(hospital_id),
    disease_id INT REFERENCES diseases(disease_id),
    prescription TEXT,
    checkup_date DATE
);

-- DEMO DOCTORS (15 doctors)
INSERT INTO doctors(name, age, gender, specialization, email, phone)
VALUES
('Dr. Mehta', 45, 'Male', 'General Medicine', 'mehta@hospital.com', '9876543210'),
('Dr. Shah', 38, 'Female', 'Endocrinology', 'shah@hospital.com', '9876543211'),
('Dr. Rao', 52, 'Male', 'Cardiology', 'rao@hospital.com', '9876543212'),
('Dr. Sharma', 41, 'Female', 'Orthopedics', 'sharma@hospital.com', '9876543213'),
('Dr. Verma', 48, 'Male', 'Neurology', 'verma@hospital.com', '9876543214'),
('Dr. Gupta', 35, 'Female', 'Dermatology', 'gupta@hospital.com', '9876543215'),
('Dr. Patel', 50, 'Male', 'Gastroenterology', 'patel@hospital.com', '9876543216'),
('Dr. Kumar', 43, 'Male', 'Pulmonology', 'kumar@hospital.com', '9876543217'),
('Dr. Singh', 47, 'Female', 'Ophthalmology', 'singh@hospital.com', '9876543218'),
('Dr. Nair', 39, 'Male', 'Pediatrics', 'nair@hospital.com', '9876543219'),
('Dr. Reddy', 44, 'Female', 'Oncology', 'reddy@hospital.com', '9876543220'),
('Dr. Iyer', 51, 'Male', 'Rheumatology', 'iyer@hospital.com', '9876543221'),
('Dr. Desai', 36, 'Female', 'Psychiatry', 'desai@hospital.com', '9876543222'),
('Dr. Bhat', 49, 'Male', 'Nephrology', 'bhat@hospital.com', '9876543223'),
('Dr. Malhotra', 42, 'Female', 'Obstetrics', 'malhotra@hospital.com', '9876543224');

-- DEMO HOSPITALS (15 hospitals)
INSERT INTO hospitals(name, location, city, email, phone)
VALUES
('City Hospital', '123 Main Street', 'Mumbai', 'info@cityhospital.com', '9876543220'),
('Apollo Hospital', '456 Health Avenue', 'Mumbai', 'contact@apollohospital.com', '9876543221'),
('Global Care', '789 Medical Road', 'Pune', 'hello@globalcare.com', '9876543222'),
('Fortis Hospital', '321 Care Lane', 'Delhi', 'info@fortis.com', '9876543223'),
('Max Healthcare', '654 Wellness Street', 'Bangalore', 'contact@maxhealth.com', '9876543224'),
('Lifespan Hospital', '987 Health Plaza', 'Chennai', 'hello@lifespan.com', '9876543225'),
('Delhi Care Medical', '147 Hospital Road', 'Delhi', 'care@delmed.com', '9876543226'),
('Bangalore Clinic', '258 Medical Park', 'Bangalore', 'info@bangclinic.com', '9876543227'),
('Chennai Medical Center', '369 Health Street', 'Chennai', 'contact@chenmc.com', '9876543228'),
('Kolkata Health', '741 Care Avenue', 'Kolkata', 'hello@kolhealth.com', '9876543229'),
('Hyderabad Hospital', '852 Medical Road', 'Hyderabad', 'info@hydhos.com', '9876543230'),
('Pune Care', '963 Health Lane', 'Pune', 'contact@punecare.com', '9876543231'),
('Gujarat Medical', '159 Hospital Street', 'Ahmedabad', 'care@gujaratmed.com', '9876543232'),
('Jaipur Clinic', '357 Wellness Road', 'Jaipur', 'hello@jaipurclinic.com', '9876543233'),
('Lucknow Health Center', '486 Medical Avenue', 'Lucknow', 'contact@lucknowhealth.com', '9876543234');

-- DEMO DISEASES (15 diseases)
INSERT INTO diseases(icd_code, name, description, treatment, prevention)
VALUES
('A01', 'Fever', 'Elevated body temperature often caused by viral or bacterial infections', 'Rest, hydration, antipyretics like paracetamol or ibuprofen', 'Maintain hygiene, avoid crowded places, get vaccinated'),
('B02', 'Diabetes', 'A chronic condition affecting blood sugar metabolism due to insufficient insulin production', 'Insulin therapy, oral medications (Metformin), diet control, exercise', 'Maintain healthy weight, regular exercise, balanced diet, avoid sugary foods'),
('C03', 'Hypertension', 'High blood pressure condition that increases risk of heart disease and stroke', 'ACE inhibitors, Beta-blockers, Diuretics, lifestyle changes', 'Reduce sodium intake, exercise regularly, stress management, limit alcohol'),
('D04', 'Asthma', 'Chronic respiratory disorder characterized by airway inflammation and narrowing', 'Inhalers (bronchodilators, corticosteroids), oral medications', 'Avoid triggers, maintain air quality, regular monitoring, allergy management'),
('E05', 'Arthritis', 'Inflammation of joints causing pain, stiffness, and reduced mobility', 'NSAIDs, physical therapy, corticosteroid injections, lifestyle modification', 'Maintain healthy weight, exercise regularly, protect joints from injury'),
('F06', 'Migraine', 'Severe headache often accompanied by nausea and sensitivity to light', 'Triptans, NSAIDs, preventive medications, lifestyle changes', 'Identify triggers, maintain regular sleep schedule, manage stress'),
('G07', 'Thyroid Disorder', 'Dysfunction of thyroid gland affecting metabolism and energy levels', 'Thyroid hormone replacement therapy, beta-blockers for hyperthyroidism', 'Regular health checkups, adequate iodine intake, stress management'),
('H08', 'Cholesterol', 'High cholesterol levels increasing risk of heart disease and stroke', 'Statins, lifestyle changes, dietary modifications, regular exercise', 'Healthy diet low in saturated fats, regular exercise, maintain weight'),
('I09', 'Anxiety', 'Mental health condition characterized by excessive worry and nervousness', 'SSRIs, cognitive behavioral therapy, relaxation techniques, counseling', 'Regular exercise, meditation, sufficient sleep, social support'),
('J10', 'Bronchitis', 'Inflammation of airways in lungs causing persistent cough', 'Cough suppressants, bronchodilators, antibiotics if bacterial, rest', 'Avoid smoking, maintain air quality, vaccinate regularly'),
('K11', 'Gastritis', 'Inflammation of stomach lining causing digestive issues and pain', 'Proton pump inhibitors, antacids, antibiotics if bacterial, diet modification', 'Avoid spicy foods, alcohol, manage stress, eat slowly'),
('L12', 'Anemia', 'Deficiency of red blood cells or hemoglobin reducing oxygen transport', 'Iron supplements, vitamin B12 injections, dietary changes, transfusions if severe', 'Iron-rich diet, adequate nutrition, regular health checkups'),
('M13', 'Back Pain', 'Discomfort in lower or upper back due to muscle strain or injury', 'Physical therapy, NSAIDs, muscle relaxants, heat/cold therapy', 'Proper posture, regular exercise, ergonomic workspace, lift carefully'),
('N14', 'Insomnia', 'Sleep disorder characterized by difficulty falling or staying asleep', 'Sleep hygiene improvements, melatonin, sedative medications, cognitive therapy', 'Regular sleep schedule, avoid caffeine, relaxation techniques, exercise'),
('O15', 'Allergies', 'Immune system reaction to harmless substances causing various symptoms', 'Antihistamines, decongestants, immunotherapy, trigger avoidance', 'Identify and avoid triggers, keep environment clean, maintain hygiene');

-- DEMO USERS (10 users)
INSERT INTO users(full_name,email,mobile,aadhaar_number,password,abha_linked)
VALUES
('Neha Sharma','neha@gmail.com','9876543210','111122223333','1234',1),
('Rahul Verma','rahul@gmail.com','9998887776','222233334444','1234',1),
('Priya Patel','priya@gmail.com','9988776655','333344445555','1234',1),
('Amit Kumar','amit@gmail.com','9977665544','444455556666','1234',1),
('Anjali Singh','anjali@gmail.com','9966554433','555566667777','1234',1),
('Vikram Rao','vikram@gmail.com','9955443322','666677778888','1234',1),
('Divya Gupta','divya@gmail.com','9944332211','777788889999','1234',1),
('Rohan Desai','rohan@gmail.com','9933221100','888899990000','1234',1),
('Sakshi Nair','sakshi@gmail.com','9922110099','999900001111','1234',1),
('Arjun Malhotra','arjun@gmail.com','9911009988','101010101010','1234',1);

-- DEMO MEDICAL RECORDS (10 records per user across 12 months of 2025)
INSERT INTO medical_records(user_id, doctor_id, hospital_id, disease_id, prescription, checkup_date)
VALUES
-- User 1 - Neha Sharma (Fever, Diabetes, Hypertension, Migraine, Anxiety)
(1, 1, 1, 1, 'Paracetamol 500mg twice daily for 3 days', '2025-01-15'),
(1, 2, 2, 2, 'Insulin 10 units daily, Metformin 500mg twice daily', '2025-02-10'),
(1, 3, 3, 3, 'Amlodipine 5mg daily, exercise for 30 mins', '2025-03-20'),
(1, 9, 1, 6, 'Sumatriptan 50mg as needed, avoid triggers', '2025-04-18'),
(1, 13, 2, 9, 'Sertraline 50mg daily, therapy sessions', '2025-05-25'),
(1, 1, 3, 1, 'Acetaminophen 650mg twice daily', '2025-06-12'),
(1, 2, 1, 2, 'Continue Insulin and Metformin, monitor glucose', '2025-07-08'),
(1, 4, 2, 5, 'Ibuprofen 400mg thrice daily, physical therapy', '2025-08-22'),
(1, 3, 3, 3, 'Increase Amlodipine to 10mg daily, reduce salt', '2025-09-14'),
(1, 6, 1, 7, 'Levothyroxine 50mcg daily, regular monitoring', '2025-10-30'),

-- User 2 - Rahul Verma (Hypertension, Cholesterol, Back Pain)
(2, 3, 2, 3, 'Lisinopril 10mg daily, reduce sodium intake', '2025-01-20'),
(2, 5, 3, 8, 'Atorvastatin 20mg at bedtime, exercise regularly', '2025-02-15'),
(2, 7, 1, 13, 'Naproxen 500mg twice daily, physical therapy', '2025-03-18'),
(2, 3, 2, 3, 'Continue Lisinopril, monitor BP weekly', '2025-04-22'),
(2, 5, 3, 8, 'Increase Atorvastatin to 40mg, diet control', '2025-05-17'),
(2, 8, 1, 10, 'Dextromethorphan, avoid irritants', '2025-06-20'),
(2, 3, 2, 3, 'Manage stress, yoga recommended', '2025-07-19'),
(2, 1, 3, 1, 'Paracetamol 500mg for fever', '2025-08-14'),
(2, 5, 2, 8, 'Continue Atorvastatin, quarterly checkup', '2025-09-21'),
(2, 7, 1, 13, 'Heat therapy, strengthen back muscles', '2025-10-25'),

-- User 3 - Priya Patel (Asthma, Allergies, Gastritis)
(3, 8, 3, 4, 'Albuterol inhaler 2 puffs twice daily', '2025-01-10'),
(3, 12, 1, 15, 'Cetirizine 10mg daily, avoid triggers', '2025-02-22'),
(3, 7, 2, 11, 'Omeprazole 20mg daily before meals', '2025-03-15'),
(3, 8, 3, 4, 'Add corticosteroid inhaler daily', '2025-04-20'),
(3, 12, 1, 15, 'Continue antihistamine, seasonal monitoring', '2025-05-18'),
(3, 7, 2, 11, 'Avoid spicy foods, continue PPI', '2025-06-25'),
(3, 8, 3, 4, 'Asthma action plan review', '2025-07-12'),
(3, 1, 1, 1, 'Acetaminophen for minor fever', '2025-08-08'),
(3, 12, 2, 15, 'Fexofenadine 180mg daily', '2025-09-19'),
(3, 7, 3, 11, 'Endoscopy recommended, continue treatment', '2025-10-28'),

-- User 4 - Amit Kumar (Diabetes, Anemia, Insomnia)
(4, 2, 1, 2, 'Insulin pump therapy, glucose monitoring', '2025-01-25'),
(4, 11, 2, 12, 'Iron supplements 325mg daily, B12 injections', '2025-02-18'),
(4, 13, 3, 14, 'Melatonin 5mg before bed, sleep hygiene', '2025-03-22'),
(4, 2, 1, 2, 'Adjust insulin dosage, HbA1c test', '2025-04-19'),
(4, 11, 2, 12, 'Increase B12 injections, dietary counseling', '2025-05-26'),
(4, 13, 3, 14, 'Cognitive behavioral therapy sessions', '2025-06-21'),
(4, 2, 1, 2, 'Diabetes education and nutrition plan', '2025-07-15'),
(4, 11, 2, 12, 'Check hemoglobin levels, transfusion if needed', '2025-08-17'),
(4, 13, 3, 14, 'Continue sleep management, reduce stress', '2025-09-23'),
(4, 1, 1, 1, 'Fever management, stay hydrated', '2025-10-29'),

-- User 5 - Anjali Singh (Thyroid, Migraine, Anxiety)
(5, 6, 2, 7, 'Levothyroxine 75mcg daily, TSH monitoring', '2025-01-18'),
(5, 9, 3, 6, 'Propranolol 40mg twice daily, avoid triggers', '2025-02-20'),
(5, 13, 1, 9, 'Paroxetine 20mg daily, regular therapy', '2025-03-16'),
(5, 6, 2, 7, 'Continue Levothyroxine, annual checkup', '2025-04-25'),
(5, 9, 3, 6, 'Add preventive migraine medication', '2025-05-22'),
(5, 13, 1, 9, 'Increase therapy frequency, meditation practice', '2025-06-19'),
(5, 6, 2, 7, 'TSH levels normal, continue same dose', '2025-07-24'),
(5, 1, 3, 1, 'Manage fever symptoms', '2025-08-20'),
(5, 9, 1, 6, 'Reduce migraine triggers, lifestyle changes', '2025-09-17'),
(5, 13, 2, 9, 'Continue anxiety management program', '2025-10-26'),

-- User 6 - Vikram Rao (Cholesterol, Back Pain, Bronchitis)
(6, 5, 1, 8, 'Simvastatin 40mg at night, low-fat diet', '2025-01-22'),
(6, 7, 2, 13, 'Physical therapy 3 times weekly, stretching', '2025-02-19'),
(6, 8, 3, 10, 'Codeine cough syrup, avoid smoke', '2025-03-21'),
(6, 5, 1, 8, 'Quarterly lipid profile, continue statin', '2025-04-24'),
(6, 7, 2, 13, 'Strengthen core muscles, ergonomic setup', '2025-05-20'),
(6, 8, 3, 10, 'Bronchodilators, rest and fluids', '2025-06-23'),
(6, 5, 1, 8, 'LDL cholesterol improved, maintain diet', '2025-07-18'),
(6, 1, 2, 1, 'Fever management with rest', '2025-08-19'),
(6, 7, 3, 13, 'Continue therapy, pain management', '2025-09-22'),
(6, 8, 1, 10, 'Respiratory assessment, breathing exercises', '2025-10-27'),

-- User 7 - Divya Gupta (Dermatology, Allergies, Anemia)
(7, 6, 2, 15, 'Cetirizine 10mg daily, hydrate skin', '2025-01-19'),
(7, 12, 1, 15, 'Antihistamine cream, avoid irritants', '2025-02-21'),
(7, 11, 3, 12, 'Iron-rich diet, ferrous sulfate 325mg daily', '2025-03-17'),
(7, 6, 2, 15, 'Continue skincare routine, SPF 50 sunscreen', '2025-04-23'),
(7, 12, 1, 15, 'Avoid allergens, pollen season precautions', '2025-05-24'),
(7, 11, 3, 12, 'B12 supplementation, reassess hemoglobin', '2025-06-22'),
(7, 6, 2, 15, 'Skin condition improving, maintain regimen', '2025-07-20'),
(7, 1, 1, 1, 'Fever care with supportive therapy', '2025-08-21'),
(7, 12, 3, 15, 'Seasonal allergy management', '2025-09-24'),
(7, 11, 2, 12, 'Iron supplementation effective, continue', '2025-10-28'),

-- User 8 - Rohan Desai (Hypertension, Gastritis, Arthritis)
(8, 3, 1, 3, 'Atenolol 50mg daily, low-sodium diet', '2025-01-21'),
(8, 7, 2, 11, 'Famotidine 20mg twice daily, bland diet', '2025-02-23'),
(8, 4, 3, 5, 'Ibuprofen 400mg thrice daily, physical therapy', '2025-03-19'),
(8, 3, 1, 3, 'BP control good, continue medication', '2025-04-26'),
(8, 7, 2, 11, 'Endoscopy normal, maintain treatment', '2025-05-21'),
(8, 4, 3, 5, 'Strengthen joints, reduce inflammation', '2025-06-24'),
(8, 3, 1, 3, 'Monitor BP regularly, exercise recommended', '2025-07-22'),
(8, 1, 2, 1, 'Fever with supportive care', '2025-08-23'),
(8, 7, 3, 11, 'Continue gastric protection', '2025-09-25'),
(8, 4, 1, 5, 'Arthritis management with therapy', '2025-10-29'),

-- User 9 - Sakshi Nair (Pediatric care, Fever, Asthma)
(9, 10, 2, 1, 'Paracetamol liquid 5ml thrice daily', '2025-01-14'),
(9, 8, 3, 4, 'Salbutamol inhaler for asthma attacks', '2025-02-17'),
(9, 10, 1, 1, 'Monitor fever, increase fluids', '2025-03-14'),
(9, 8, 2, 4, 'Regular asthma monitoring, action plan', '2025-04-21'),
(9, 10, 3, 1, 'Fever management with rest', '2025-05-19'),
(9, 8, 1, 4, 'Assess asthma control, adjust treatment', '2025-06-20'),
(9, 10, 2, 1, 'Continue pediatric fever protocols', '2025-07-16'),
(9, 8, 3, 4, 'Asthma education for caregivers', '2025-08-18'),
(9, 1, 1, 1, 'General fever care', '2025-09-20'),
(9, 8, 2, 4, 'Asthma review and medication adjustment', '2025-10-24'),

-- User 10 - Arjun Malhotra (Oncology, Anemia, Anxiety)
(10, 11, 1, 12, 'Chemotherapy schedule, supportive care', '2025-01-23'),
(10, 11, 2, 12, 'Blood transfusion, growth factor injections', '2025-02-24'),
(10, 13, 3, 9, 'Antidepressants, cancer support group', '2025-03-23'),
(10, 11, 1, 12, 'Ongoing cancer treatment protocol', '2025-04-27'),
(10, 11, 2, 12, 'Monitor hemoglobin, manage side effects', '2025-05-23'),
(10, 13, 3, 9, 'Psychological support continuation', '2025-06-25'),
(10, 11, 1, 12, 'Treatment assessment, response evaluation', '2025-07-23'),
(10, 1, 2, 1, 'Fever management during treatment', '2025-08-24'),
(10, 11, 3, 12, 'Anemia management ongoing', '2025-09-26'),
(10, 13, 1, 9, 'Mental health check and coping strategies', '2025-10-30');