SET search_path TO createx;

CREATE TABLE instructors (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    job_title VARCHAR(150),
    photo_url VARCHAR(255),
    rating NUMERIC(2,1),
    courses_count INT,
    students_count INT,
    description TEXT,
    profession VARCHAR(100) NOT NULL,
    title VARCHAR(200) NOT NULL
);

INSERT INTO instructors (name, job_title, photo_url, rating, courses_count, students_count, description, profession, title) VALUES 
('Jerome Bell','Digital Marketing Strategist & Performance Specialist', '/src/CoursesPage/img/coursesblokJerome.png', 4.5, 6, 120, 'An experienced marketing strategist focused on data-driven advertising and growth solutions. Develops effective promotion models, optimizes performance campaigns, and helps brands scale through analytics, creative strategy, and audience insights.', 'Marketing','The Ultimate Google Ads Training Course'),
('Marvin McKinney','Product Manager & Agile Methodology Expert', '/src/CoursesPage/img/coursesblokMarvin.png', 4.7, 23, 500, 'A skilled product manager with a strong background in building and launching digital products. Specializes in Agile processes, product strategy, and cross-functional team collaboration. Helps professionals understand product thinking and make informed decisions.', 'Management','Product Management Fundamentals'),
('Leslie Alexander Li','HR Business Partner & Talent Acquisition Specialist', '/src/CoursesPage/img/coursesblokLeslie.png', 4.6, 13, 70, 'An HR expert with extensive experience in recruitment, employee development, and building efficient HR processes. Supports organizations in finding talent, improving team interactions, and creating a productive working environment.', 'HR & Recruiting','HR Management and Analytics'),
('Kristin Watson','Brand Manager & PR Communications Expert', '/src/CoursesPage/img/coursesblokKristin.png', 4.9, 73, 111, 'A creative marketing professional with deep expertise in brand strategy and public relations. Develops communication systems, strengthens brand identity, and helps businesses build long-term relationships with their audiences.', 'Marketing','Brand Management & PR Communications'),
('Guy Hawkins','Senior UI/UX Designer & Creative Lead', '/src/CoursesPage/img/coursesblokGuy.png', 4.5, 33, 7, 'A senior designer specializing in user experience, interface design, and product aesthetics. Combines creative vision with analytical thinking to create intuitive, user-focused solutions. Guides students in applying modern design practices to real projects.', 'Design','Graphic Design Basic'),
('Dianne Russell','Business Development Manager in Tech Industry', '/src/CoursesPage/img/coursesblokDianne.png', 4.9, 143, 340, 'A business development specialist with solid experience in strategic partnerships and market expansion. Helps companies identify opportunities, build scalable processes, and create effective growth strategies in the tech sector.', 'Management','Business Development Management'),
('Brooklyn Simmons','Software Architect & Lead Backend Engineer', '/src/CoursesPage/img/coursesblokBrooklyn.png', 4.0, 40, 100, 'A software engineering professional with deep knowledge of distributed systems, backend architecture, and high-load solutions. Builds reliable technical platforms and teaches students the principles of scalable, efficient development.', 'Development','Highload Software Architecture'),
('Kathryn Murphy','Recruitment Consultant & HR Analytics Specialist', '/src/CoursesPage/img/coursesblokKathryn.png', 4.9, 263, 167, 'A recruiting professional with strong analytical skills and experience in selecting and assessing candidates. Develops hiring strategies, improves recruitment pipelines, and helps organizations build high-performing teams through structured HR analytics.', 'HR & Recruiting','Human Resources – Selection and Recruitment'),
('Cody Fisher','Senior UX designer in IT Product Company', '/src/CoursesPage/img/coursesblokCody.png', 4.9, 4, 350, 'Mattis adipiscing aliquam eu proin metus a iaculis faucibus. Tempus curabitur venenatis, vulputate venenatis fermentum ante. Nisl, amet id semper semper quis commodo, consequat. Massa rhoncus sit morbi odio. Sit maecenas nibh consectetur vel diam. Sem vulputate molestie laoreet at massa sed pharetra. Ac commodo platea id habitasse proin. Nullam sit nec ipsum posuere non. Nam vel aliquam tristique sollicitudin interdum quam.', 'Design','User Experience. Human-centered Design');



CREATE TABLE course_cards (
    id SERIAL PRIMARY KEY,
    photo_url VARCHAR(255),
    instructor_id INT REFERENCES instructors(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT true
);

INSERT INTO course_cards (photo_url, instructor_id) VALUES
('/src/HomePage/Courses/img/CoursesJerome.png', 1),
('/src/HomePage/Courses/img/CoursesMarvin.png', 2),
('/src/HomePage/Courses/img/CoursesLeslie.png', 3),
('/src/HomePage/Courses/img/CoursesKristin.png', 4),
('/src/HomePage/Courses/img/CoursesDianne.png', 6),
('/src/HomePage/Courses/img/CoursesGuy.png', 5),
('/src/HomePage/Courses/img/CoursesBrooklyn.png', 7),
('/src/HomePage/Courses/img/CoursesKathryn.png', 8),
('/src/HomePage/Courses/img/CoursesCody.png', 9);



CREATE TABLE course_details (
    id SERIAL PRIMARY KEY,
    course_id INT REFERENCES course_cards(id) ON DELETE CASCADE,
    start_date DATE,
    end_date DATE,
    duration_text VARCHAR(100),
    lessons_count INT,
    price_per_month INT,
    description TEXT,
    instructors_details_url VARCHAR(255)
);

INSERT INTO course_details 
(course_id, start_date, end_date, duration_text, lessons_count, price_per_month, description, instructors_details_url) VALUES
(1, '2025-08-28', '2025-11-27', '3 months', 16, 33,
'This course provides a complete understanding of Google Ads tools, strategies, and optimization techniques. You will learn how to structure campaigns, target audiences precisely, and analyze performance data to maximize return on ad spend. The program covers real case studies and practical exercises designed to help you confidently launch and scale advertising campaigns.',
''),
(2, '2025-11-04', '2025-12-25', '1 month', 5, 480,
'A practical introduction to product management focused on real workflows, decision-making, and Agile methodologies. The course covers the product development lifecycle, user research, MVP creation, and team collaboration. You will learn to prioritize tasks, define product vision, and manage cross-functional communication effectively.',
''),
(3, '2025-08-05', '2025-11-05', '3 months', 15, 66,
'This course explores the foundations of HR processes, talent acquisition, and analytics-driven decision-making. You will study employee motivation, retention strategies, and HR metrics that influence organizational performance. The program includes practical tools for improving recruitment pipelines and building strong, high-performing teams.',
''),
(4, '2025-10-11', '2025-12-10', '2 months', 10, 265,
'A comprehensive course on building, promoting, and managing brands in a competitive digital environment. You will learn to develop communication strategies, create a strong brand identity, and work with media channels effectively. The course includes practical PR tools and real cases to help you strengthen brand reputation and audience engagement.',
''),
(5, '2025-09-02', '2025-10-02', '1 month', 4, 500,
'An introductory course focused on the fundamentals of graphic design, composition, color theory, and typography. You will explore modern design tools and learn how to create visually appealing layouts for digital and print media. Practical assignments will help you develop essential design skills and build confidence for future creative projects.',
''),
(6, '2025-05-01', '2025-09-01', '4 months', 22, 100,
'This course teaches effective strategies for analyzing markets, building partnerships, and planning business growth. You will learn how to identify opportunities, evaluate risks, and negotiate with stakeholders. The program combines theoretical foundations with real-world examples from the tech industry.',
''),
(7, '2025-09-07', '2025-11-02', '3 months', 17, 200,
'A deep technical course focused on designing scalable, fault-tolerant, and high-performance systems. You will learn architectural patterns, database scaling techniques, and distributed system principles. The program includes real-world cases that demonstrate how high-load solutions are built and maintained in modern companies.',
''),
(8, '2025-07-24', '2025-09-23', '2 months', 11, 75,
'A practical course dedicated to recruitment strategies, interviewing techniques, and candidate evaluation tools. You will learn how to improve hiring efficiency, structure the selection process, and build a strong recruitment pipeline. The course is ideal for HR specialists who aim to refine their skills and improve hiring outcomes.',
''),
(9, '2025-09-07', '2025-11-02', '2 months', 16, 120,
'Bibendum vulputate adipiscing venenatis at est, a eu tincidunt. Leo aenean congue in sagittis, felis maecenas amet varius at. Pellentesque euismod in faucibus at elementum. Tellus maecenas libero est tempus sit cras at malesuada diam. Consequat senectus dictumst non hac dignissim montes, pretium, egestas molestie. Sed magna aliquet ornare nibh vel lectus diam eget pretium. Lorem risus nunc tincidunt tortor, mi nulla pellentesque.',
'/src/CoursesPage/img/detailsCody.png');



CREATE TABLE what_you_will_learn (
    id SERIAL PRIMARY KEY,
    course_id INT REFERENCES course_cards(id) ON DELETE CASCADE,
    item_text VARCHAR(255) NOT NULL
);

INSERT INTO what_you_will_learn (course_id, item_text) VALUES
(9, 'A fermentum in morbi pretium aliquam adipiscing donec tempus.'),
(9, 'Vulputate placerat amet pulvinar lorem nisl.'),
(9, 'Consequat feugiat habitant gravida quisque elit bibendum id adipiscing sed.'),
(9, 'Egestas id in ultrices commodo nibh.'),
(9, 'Fringilla in nec risus congue venenatis pretium posuere nec.'),
(9, 'Cursus eu pretium, vulputate tempus quam massa sed at.');




CREATE TABLE lectures (
    id SERIAL PRIMARY KEY,                
    event_day INT NOT NULL CHECK (event_day BETWEEN 1 AND 31),  
    month_name VARCHAR(20) NOT NULL,     
    event_time_start TIME NOT NULL,      
    event_time_end TIME NOT NULL,       
    title VARCHAR(255) NOT NULL,          
    lecture_type VARCHAR(100) NOT NULL  
);

INSERT INTO lectures (event_day, month_name, event_time_start, event_time_end, title, lecture_type) VALUES
(5, 'August', '11:00', '14:00', 'Formation of the organizational structure of the company in the face of uncertainty.', 'Online master-class'),
(24, 'July', '11:00', '12:30', 'Building a customer service department. Best Practices.', 'Online lecture'),
(16, 'July', '10:00', '13:00', 'How to apply methods of speculative design in practice. Worldbuilding prototyping.', 'Online workshop');




create table meet_team(
id SERIAL primary key,
photo_url VARCHAR(255) NOT NULL,
team_name VARCHAR(100) not null,
job_title VARCHAR(100) not null
);

insert into meet_team (photo_url, team_name, job_title) values 
('/src/HomePage/MeetTeam/img/Russell.png', 'Dianne Russell', 'Founder and CEO'),
('/src/HomePage/MeetTeam/img/Bell.png','Jerome Bell', 'Founder and Program Director'),
('/src/HomePage/MeetTeam/img/Watson.png','Kristin Watson', 'Marketer, Curator of Marketing Course'),
('/src/HomePage/MeetTeam/img/McKinney.png','Marvin McKinney', 'PM, Curator of Management Course'),
('/src/HomePage/MeetTeam/img/AlexanderLi.png','Leslie Alexander Li', 'Curator of HR & Recruting Course'),
('/src/HomePage/MeetTeam/img/Murphy.png','Kathryn Murphy', 'Analyst and Marketing specialist'),
('/src/HomePage/MeetTeam/img/Simmons.png','Brooklyn Simmons', 'Curator of Development Course'),
('/src/HomePage/MeetTeam/img/Fisher.png','Cody Fisher', 'UX Designer, Curator of Design Course');



CREATE TABLE reviews (
    id SERIAL PRIMARY KEY,
    avatar_url VARCHAR(255) NOT NULL,   
    reviewer_name VARCHAR(100) NOT NULL, 
    review_text TEXT NOT NULL,         
    position VARCHAR(100),               
    course VARCHAR(150),                 
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

insert into reviews (avatar_url, reviewer_name, review_text, position, course) values 
('/src/HomePage/MeetTeam/img/avaBraces.svg', 'Eleanor Pena', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Justo, amet lectus quam viverra mus lobortis fermentum amet, eu. Pulvinar eu sed purus facilisi. Vitae id turpis tempus ornare turpis quis non. Congue tortor in euismod vulputate etiam eros. Pulvinar neque pharetra arcu diam maecenas diam integer in.', 'Position', 'Course'),
('/src/HomePage/MeetTeam/img/avaBraces.svg', 'Katrin Vana', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Justo, amet lectus quam viverra mus lobortis fermentum amet, eu. Pulvinar eu sed purus facilisi. Vitae id turpis tempus ornare turpis quis non. Congue tortor in euismod vulputate etiam eros. Pulvinar neque pharetra arcu diam maecenas diam integer in.', 'Position', 'Course'),
('/src/HomePage/MeetTeam/img/avaBraces.svg', 'Vika Keka', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Justo, amet lectus quam viverra mus lobortis fermentum amet, eu. Pulvinar eu sed purus facilisi. Vitae id turpis tempus ornare turpis quis non. Congue tortor in euismod vulputate etiam eros. Pulvinar neque pharetra arcu diam maecenas diam integer in.', 'Position', 'Course'),
('/src/HomePage/MeetTeam/img/avaBraces.svg', 'Lera Uls', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Justo, amet lectus quam viverra mus lobortis fermentum amet, eu. Pulvinar eu sed purus facilisi. Vitae id turpis tempus ornare turpis quis non. Congue tortor in euismod vulputate etiam eros. Pulvinar neque pharetra arcu diam maecenas diam integer in.', 'Position', 'Course'),
('/src/HomePage/MeetTeam/img/avaBraces.svg', 'Yrer Jue', 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Justo, amet lectus quam viverra mus lobortis fermentum amet, eu. Pulvinar eu sed purus facilisi. Vitae id turpis tempus ornare turpis quis non. Congue tortor in euismod vulputate etiam eros. Pulvinar neque pharetra arcu diam maecenas diam integer in.', 'Position', 'Course');


