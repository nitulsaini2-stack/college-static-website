import React,{useState,useEffect} from 'react';
import { Tab, Row, Col, Nav, Form, Button } from 'react-bootstrap';
// import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram } from 'react-icons/fa';
// import { useLocation } from 'react-router-dom';
import "./Admission.css"

const AllCourses = ({path}) => {
  const [key, setKey] = useState(path);
  
  const courses = {
    engineering:{
      label:"Engineering & Technology",
      link:"/engineering",
      image1:"1.jpg",
      title1:"About the course",
      description1:`IIMT commits itself to being a part of this transforming environment with a 
        holistic and future vision where in the talents of students are nurtured and 
        developed to produce ace professionals suitably equipped, confident, competent, 
        and capable of serving national and global cooperation. IIMT welcomes students 
        for professional studies and exciting careers in Bachelor of Technology in the 
        fields of Computer Science Engineering, Electrical Engineering, Information 
        Technology, Electronics & Communication Engineering, Mechanical Engineering and
        Civil Engineering.`,
      image2:"2.jpg",
      title2:"Future Prospects",
      description2:`The professional and technical education structure in India today has gained impetus in 
        light of global economic transformation. An intelligent and imaginative appreciation of
        the potential and opportunities of the convergence of technologies is a must for anyone
        concerned with all industries and businesses. The convergence of computing, 
        communication, and content technologies into integrated business solutions has 
        amplified the impact of individual technologies.`,
      html:`<div class="details">
        <h5 class="m-b5">B. Tech (Bachelor of Technology) </h5>
        <p>Duration and Affiliation 4-year full-time program affiliated with AKTU, Lucknow, and 
          approved by AICTE. Eligibility: 50% in 10+2 with PCM.</p>
          <h5>Branch Offered</h5>
          <ol>
          
          <li>Civil Engineering</li>
          <li>Electrical Engineering</li>
          <li>Mechanical Engineering</li>
          <li>Computer Science Engineering</li>
          <li>Information Technology</li>
          <li>Electronics &amp; Communication Engineering</li>

          </ol>
        <h5 class="m-b5" id="civil">Department of Civil Engineering  </h5>
        <h6>Course Offered- B.Tech (Civil Engineering)</h6>
        <h6>Course Type</h6>
        <p>Four Year full time programmes affiliated to AKTU, Lucknow &amp; approved by AICTE.</p>
        <h6>Eligibility</h6>
        <p>10+2(PCM) level examination or its equivalent from any recognized Board/University with minimum 50% marks</p>
        <h6>Entry mode</h6>
        <p>There are two entry mode for above programme</p>
        <ul>
          <li>In first year (after 12th with PCM)</li>
          <li>In second year (after diploma)</li>
        </ul>
        <h6>Admission Procedure</h6>
        <p>Through Counseling of qualified candidates of JEEMAINS/CUET.<br>
          Direct Admission on vacant seats based on merit in qualifying examination with 50% marks in required subject combination.
        </p>
          <h6>Main Courses </h6>
        <ol class="list-checked primary">
          
          <li>Basic Surveying. </li>
          <li>Building Materials Construction.</li>
          <li>Structural Analysis.</li>
          <li>Concrete Structure.</li>
          <li>Geo Technical Engineering.</li>
          <li>Steel Structure .</li>
          <li>Environment &amp; Ecology.</li>
            <li>Matrix Analysis of Structure.</li>
          <li>Seismic Analysis of Structure.</li>
          <li>Design of Waste Water System.</li>
          <li>Plastic Design of Steel Structure . </li>
          <li>Water Resource Engineering Main Courses Information Technology Engineering . </li>
          </ol>
          <h6>Facilities</h6>
          <ol class="list-checked primary">
            <li>Building Materials Testing Lab</li> 
            <li>Building Construction Lab </li>
            <li>Fluid Mechanics Lab </li>
            <li>Transportation Engineering Lab</li>
            <li>Structure Analysis Lab </li>
            <li>Surveying &amp; Geoinformatics Lab</li>
          </ol>
          <hr>
          <h5 class="m-b5" id="info">Department of Information Technology  </h5>
        <h6>Course Offered- B.Tech (Information Technology)</h6>
        <h6>Course Type</h6>
        <p>Four Year full time programmes affiliated to AKTU, Lucknow &amp; approved by AICTE.</p>
        <h6>Eligibility</h6>
        <p>10+2(PCM) level examination or its equivalent from any recognized Board/University with minimum 50% marks</p>
        <h6>Entry mode</h6>
        <p>There are two entry mode for above programme</p>
        <ul>
          <li>In first year (after 12th with PCM)</li>
          <li>In second year (after diploma)</li>
        </ul>
        <h6>Admission Procedure</h6>
        <p>Through Counseling of qualified candidates of JEEMAINS/CUET.<br>
          Direct Admission on vacant seats based on merit in qualifying examination with 50% marks in required subject combination.
        </p>
          <h5 class="m-b5" id="info">Main Course  </h5>
        <ul class="list-checked primary">
          <li>Introduction to Web Technology. </li>
          <li>Artificial Intelligence . </li>
          <li>Digital Image Processing .</li>
          <li>Multimedia System .</li>
          <li>Database Management System .</li>
          <li>Automatic Control System .</li>
          <li>IT for Forensic Science .</li>
          <li>E-Commerce .</li>
            <li>Digital logic design .</li>
          <li>Software Engineering .</li>					
          </ul>
          <hr>
          <h5 class="m-b5" id="mach">Department of Mechanical Engineering  </h5>
        <h6>Course Offered- B.Tech (Mechanical Engineering)</h6>
        <h6>Course Type</h6>
        <p>Four Year full time programmes affiliated to AKTU, Lucknow &amp; approved by AICTE.</p>
        <h6>Eligibility</h6>
        <p>10+2(PCM) level examination or its equivalent from any recognized Board/University with minimum 50% marks</p>
        <h6>Entry mode</h6>
        <p>There are two entry mode for above programme</p>
        <ul>
          <li>In first year (after 12th with PCM)</li>
          <li>In second year (after diploma)</li>
        </ul>
        <h6>Admission Procedure</h6>
        <p>Through Counseling of qualified candidates of JEEMAINS/CUET.<br>
          Direct Admission on vacant seats based on merit in qualifying examination with 50% marks in required subject combination.
        </p>
          <h5 class="m-b5" id="mach">Main Courses</h5>
        <ul class="list-checked primary">
          
          <li>Fluid Mechanics. </li>
          <li>Manufacturing Technology.</li>
          <li>Machine Design.</li>
          <li>Heat &amp; Mass Transfer.</li>
          <li>Material Management.</li>
          <li>Design of Machine Elements.</li>
          <li>Mechanics of Solids .</li>
            <li>CAD &amp; CAM .</li>
          <li>Automobile Engineering .</li>
          <li>Operation Research .</li>
          <li>Advance Welding Technology .</li>
          <li>Thermal Turbo Machines Electrical Engineering .</li>
          </ul>
          <h6>Facilities</h6>
          <ol class="list-checked primary">
            <li>Applied Mechanical Lab</li> 
            <li>Basic Mechanical &amp; Civil Eng Lab  </li>
            <li>Mechanics of Solids Lab  </li>
            <li>Hydraulics &amp; Hydraulic Mechanics Lab </li>
            <li>Thermal Engg Lab  </li>
            <li>Machine Design Lab </li>
            <li>Production Technology Lab  </li>
            <li>Metrology &amp; Measuring Instruments Lab </li>
          </ol>
          <hr>
          <h5 class="m-b5" id="elec">Department of Electrical Engineering </h5>
        <h6>Course Offered- B.Tech (Electrical Engineering)</h6>
        <h6>Course Type</h6>
        <p>Four Year full time programmes affiliated to AKTU, Lucknow &amp; approved by AICTE.</p>
        <h6>Eligibility</h6>
        <p>10+2(PCM) level examination or its equivalent from any recognized Board/University with minimum 50% marks</p>
        <h6>Entry mode</h6>
        <p>There are two entry mode for above programme</p>
        <ul>
          <li>In first year (after 12th with PCM)</li>
          <li>In second year (after diploma)</li>
        </ul>
        <h6>Admission Procedure</h6>
        <p>Through Counseling of qualified candidates of JEEMAINS/CUET.<br>
          Direct Admission on vacant seats based on merit in qualifying examination with 50% marks in required subject combination.
        </p>

          <h5 class="m-b5" id="elec">Main Course  </h5>
        <ul class="list-checked primary">
          <li>Electrical Network Analysis &amp; Synthesis . </li>
          <li>Electrical Measurement &amp; Measuring Instruments . </li>
          <li>Electrical Machines .</li>
          <li>Power System Operation &amp; Control .</li>
          <li>High Voltage Engineering .</li>
          <li>Digital Control System .</li>
          <li>Non Conventional Energy Resources  .</li>
          <li>Electrical Network Analysis &amp; Synthesis .</li>
            <li>Electrical Measurement &amp; Measuring Instruments .</li>
          <li>Electrical Machines .</li>
          <li>Power System Operation &amp; Control .</li>
          <li>High Voltage Engineering . </li>
          <li>Digital Control System. </li>											
          <li>Non Conventional Energy Resources . </li>
          </ul>
          <h6>Facilities</h6>
          <ol class="list-checked primary">
            <li>Basic Electrical Engineering Lab </li> 
            <li>Electrical Measurement Lab </li>
            <li>Network Lab </li>
            <li>Power System Lab </li>
            <li>Power Electronics &amp; Drives Lab </li>
            <li>Simulation Lab</li>
            <li>Electric Machines Lab </li>
          </ol>
          <hr>
          <h5 class="m-b5" id="cs">Department of Computer Science &amp; Engineering </h5>
        <h6>Course Offered- B.Tech (Computer Science &amp; Engineering )</h6>
        <h6>Course Type</h6>
        <p>Four Year full time programmes affiliated to AKTU, Lucknow &amp; approved by AICTE.</p>
        <h6>Eligibility</h6>
        <p>10+2(PCM) level examination or its equivalent from any recognized Board/University with minimum 50% marks</p>
        <h6>Entry mode</h6>
        <p>There are two entry mode for above programme</p>
        <ul>
          <li>In first year (after 12th with PCM)</li>
          <li>In second year (after diploma)</li>
        </ul>
        <h6>Admission Procedure</h6>
        <p>Through Counseling of qualified candidates of JEEMAINS/CUET.<br>
          Direct Admission on vacant seats based on merit in qualifying examination with 50% marks in required subject combination.
        </p>	
          <h5 class="m-b5" id="cs">Main Course </h5>
        <ul class="list-checked primary">
          <li>Discrete Structure . </li>
          <li>Data Structure Using C  . </li>
          <li>Computer Graphics  .</li>
          <li>Compiler Design .</li>
          <li>Design &amp; Analysis of Algorithm  .</li>
          <li>Principal Programming Language .</li>
          <li>Introduction to web Technology  .</li>
          <li>Digital Image Processing  .</li>
            <li>Computational Geometry  .</li>
          <li>Computational Complexity .</li>
          <li>Cryptography &amp; Network Security  .</li>
          <li>Distributed Data Base. </li>
          
          </ul>
          <h6>Facilities</h6>
          <ol class="list-checked primary">
            <li>Algorithm Lab   </li> 
            <li>Operating System Lab   </li>
            <li>Web Technology Lab  </li>
            <li>Computer Graphics Lab</li>
            <li>Digital Image Processing Lab   </li>
            
          </ol>
          <hr>
          <h5 class="m-b5" id="electro">Department of Electronics &amp; Communication Engineering   </h5>
        <h6>Course Offered- B.Tech (Electronics &amp; Communication Engineering )</h6>
        <h6>Course Type</h6>
        <p>Four Year full time programmes affiliated to AKTU, Lucknow &amp; approved by AICTE.</p>
        <h6>Eligibility</h6>
        <p>10+2(PCM) level examination or its equivalent from any recognized Board/University with minimum 50% marks</p>
        <h6>Entry mode</h6>
        <p>There are two entry mode for above programme</p>
        <ul>
          <li>In first year (after 12th with PCM)</li>
          <li>In second year (after diploma)</li>
        </ul>
        <h6>Admission Procedure</h6>
        <p>Through Counseling of qualified candidates of JEEMAINS/CUET.<br>
          Direct Admission on vacant seats based on merit in qualifying examination with 50% marks in required subject combination.
        </p>	

          <h5 class="m-b5" id="electro">Main Course</h5>
        <ul class="list-checked primary">
          <li>Electronic Devices. </li>
          <li>Digital System Design. </li>
          <li>Integrated Circuits Antenna &amp; Wave Propagation.</li>
          <li>Signal Processing .</li>
          <li>VLSI Design  .</li>
          <li>Microwave Engineering .</li>
          <li>Digital Communication  .</li>
          <li>Industrial Electronics .</li>
            <li>Optical Communication  .</li>
          <li>Electronics Switching  .</li>
          <li>Wireless Mobile Communication .</li>													
          </ul>
          <h6>Facilities</h6>
          <ol class="list-checked primary">
            <li>Digital Electronics Lab  </li> 
            <li>Network Analysis &amp; Synthesis Lab  </li>
            <li>Electronic Circuits Lab </li>
            <li>Digital Communication Lab </li>
            <li>Microwave &amp; Fiber Optics Lab  </li>
            <li>CAD of Electronics Lab</li>
            <li>Microprocessor Lab </li>
          </ol>
      </div>`
      
    },
    polytechnic:{
      label:"Polytechnic",
      link:"/polytechnic",
      image1:"3.jpg",
      title1:"About the course",
      description1:`Polytechnic Diploma Engineering courses are short in 
        term that focus on training a person in a particular field. The course is
        designed in such away that the person gets basic theoretical and 
        practical knowledge about the course, apart from the extensive practical 
        training needed in the industry. After this diploma, one can enroll in a 
        three years B Tech course.`,
      image2:"4.jpg",
      title2:"Future Prospects",
      description2:`Government and Private organizations offers training and jobs in 
        many fields such as design, maintenance, estimation, construction, software & 
        hardware development etc. Students may also go for B.Tech in their respective field.`,
      html:`<div class="details">
            <h5 class="m-b5">Branches </h5>
            <h5 class="m-b5">Civil Engineering </h5>
            <h5 class="m-b5">Mechanical Engineering</h5>
            <h5 class="m-b5">Electrical Engineering  </h5>
              <hr>
              <h5 id="civil">Polytechnic (CE)</h5>
              <h6>Course Type</h6>
              <p>Diploma Programme</p>
              <h6>Eligibility</h6>
              <p>High School with minimum 35% marks</p>
              <h6>Admission Procedure</h6>
              <p>Through counseling after State Entrance Examination conducted by JEECUP.</p>

              <hr>
              <h5 id="elec">Polytechnic (EE)</h5>
              <h6>Course Type</h6>
              <p>Diploma Programme</p>
              <h6>Eligibility</h6>
              <p>High School with minimum 35% marks</p>
              <h6>Admission Procedure</h6>
              <p>Through counseling after State Entrance Examination conducted by JEECUP.</p>
              

              <hr>
              <h5 id="mach">Polytechnic (ME(Pro))</h5>
              <h6>Course Type</h6>
              <p>Diploma Programme</p>
              <h6>Eligibility</h6>
              <p>High School with minimum 35% marks</p>
              <h6>Admission Procedure</h6>
              <p>Through counseling after State Entrance Examination conducted by JEECUP.</p>

              <hr>
              <h5>Polytechnic (ME)</h5>
              <h6>Course Type</h6>
              <p>Diploma Programme</p>
              <h6>Eligibility</h6>
              <p>High School with minimum 35% marks</p>
              <h6>Admission Procedure</h6>
              <p>Through counseling after State Entrance Examination conducted by JEECUP.</p>
									
      </div>`
    },
    pharmacy:{
      label:"Pharmacy",
      link:"/pharmacy",
      image1:"5.jpg",
      title1:"About the course",
      description1:`Pharmacy is one of the most popular job oriented courses among 
        the science students after class12th. In this course the students study about the 
        drugs and medicines, dispensing, dosage form, pharmaceutical engineering etc. 
        The Bachelor of Pharmacy is a four-year (Eight Semester) degree Programme and popularly
        known as B Pharm. Similarly Diploma of Pharmacy is a two-year diploma course popularly 
        known as D Pharm. This degree or diploma is a prerequisite for registration to practice
        as a pharmacist. It is a training to understand the properties and impacts of medicines
        and developing the skills required to counsel patients about their use. Pharmacy 
        degree/diploma holders can work in several fields such as in Production, 
        Manufacturing, Sales, Marketing, Analysis, Testing,Research & Development, Regulatory
        Bodies, Hospitals and Academics.`,
      image2:"6.jpg",
      title2:"Future Prospects",
      description2:`The pharmacy sector offers lots of opportunities to the students after the completion
        of the course. The students can work in a Pharmaceutical company or can practice as a 
        Pharmacist in hospitals. There are a huge number of opportunities available for the 
        students in both public and the private sectors. Beside this, they can also work in 
        multinational companies or can work as Hospital Pharmacist, Railway Pharmacist, 
        Community Pharmacist, Drug Inspector, Drug Controller, Medical Representative, Patient
        Counselor, Quality Control Officer, Quality Assurance Officer, Production Officer, 
        Production Manager, Assistant Professor and Lecturer. Apart from that one can also 
        start her/his own consultancy & medical shop of retail or wholesale.`,
      html:`<div class="details">
										
										<h6>Course Offered</h6><h6>
										<p>Diploma in Pharmacy (D.Pharm)</p>
										</h6><h6>About the course</h6>
										<p>	Two years full time Diploma Course affiliated to BTEUP, Lucknow.</p>
										<h6>Eligibility</h6>
										<p>Passed 12th Std. examination with Physics and Chemistry as compulsory subjects
											 along with one of the Mathematics/ Biology.</p>
										<h6>Admission Procedure</h6>
										<p>Through counseling after State Entrance Examination conducted by JEECUP.</p>
											  
										<h5>Facilities</h5>
											<ol class="list-checked primary">
											
											<li>Pharmaceutics Lab </li>
											<li>Pharmaceutical Chemistry Lab</li>
											<li>Pharmacology Lab</li>
											<li>Pharmacognosy Lab</li>
											<li>Pharmacy Practice Lab </li>
											<li>Human Anatomy &amp; Physiology Lab </li>
											<li>Pharmacy Practice Lab </li>
											<li>Biochemistry Lab  </li>
											<li>Biotechnology &amp; Microbiology Analysis Lab  </li>

											</ol>
                      </div>`
    },
    science:{
      label:"Basic Science",
      link:"/science",
      image1:"7.jpg",
      title1:"About the course",
      description1:`Technology is the name we use to describe all the fun things we 
        design using our knowledge to make lives better and it is the ultimate outcome of the 
        application of the sciences. Without the application of sciences there would be no 
        artificial light or heat other than by burning resources such as wood directly, 
        no long-distance communications without getting or lighting signaling fires and no 
        medicines at all except by sheer fluke. Basic Sciences help us to explain, how 
        preexisting things function or why things happen? In this department, students will 
        learn about Sciences (Physics, Chemistry, Mathematics, Zoology Botany) by 
        the experts & highly qualified and experienced teachers. `,
      image2:"8.jpg",
      title2:"Future Prospects",
      description2:`After doing BSc, students can enter in every field of higher 
        education, technical, non-technical, research field etc. and also get a better job
        everywhere in the industries.`,
      html:`<div class="details">
											 <h5 class="m-b5">Courses Offered  </h5>
											 <p><b>B.Sc. (PCM) -</b> Bachelor of Science in Physics, Chemistry, Mathematics</p>	  
											 <h6>Course Type</h6>
											 <p>Three years full time programme affiliated to MSU  Saharanpur.</p>
										<h5 class="m-b5">Eligibility </h5>
										<p>10+2 pass with Math’s.</p>
										<hr>
										<p><b>B.Sc. (CBZ) -</b> Bachelor of Science in Chemistry, Botany, Zoology.</p>
										<h6>Course Type</h6>
										<p>Three years full time programme affiliated to MSU  Saharanpur.</p>
										<h5 class="m-b5">Eligibility </h5>
										<p>10+2 pass with Math’s.</p>
										<h5 class="m-b5" id="Duration &amp; Affiliation">Facilities </h5>
										<ul class="list-checked primary">
											<li>Physics Lab  </li>
											<li>Chemistry Lab </li>
											<li>Botany Lab</li>
											<li>Zoology Lab</li>
											
										</ul></div>`
    },
    management:{
      label:"Management",
      link:"/management",
      image1:"9.jpg",
      title1:"About the course",
      description1:` The course work for the IIMT students of Management & Commerce area has
        been specifically designed to develop the analytical & entrepreneurial skills needed to
        deal with complex interdisciplinary phenomenon. In addition to required discipline, 
        special focus has been given to Guest lectures, Seminars, Workshops etc so as to fulfill
        today's requirements. The main aim of these programs is to provide the best possible 
        inputs to the students relevant to business, industry & trade. It also prepares 
        students for a golden career empowering them with communication & critical thinking 
        skills that lead to opulence, dignity & fortune. Future Prospects The management & 
        Commerce programs facilitate students with wonderful career opportunities, including 
        the chance to occupy positions of prestige & responsibility with high career prospects 
        to secure jobs at the leading corporates & to develop the ability to become successful 
        entrepreneurs by inculcating leadership & management abilities in students along with 
        batter opportunities in academics. `,
      image2:"10.jpg",
      title2:"Future Prospects",
      description2:`The management & Commerce programs facilitate students with wonderful career 
        opportunities, including the chance to occupy positions of prestige & responsibility with
        high career prospects to secure jobs at the leading corporates & to develop the ability
        to become successful entrepreneurs by inculcating leadership & management abilities in 
        students along with better opportunities in academics.`,
      html:`<div class="details">
											  <h6>Course Offered </h6>
											<p class="m-b5"><b>BBA </b>(Bachelor of Business Administration) </p>
										<h6>About the course</h6>
										<p>Three years full time program affiliated to MS University Saharanpur.</p>
										<p><b> Eligibility:</b> 10+2 with 40% marks for SC/ST &amp; 45% marks for others.</p>
										
											<h5 class="m-b5" id="info">Facilities  </h5>
										<ul class="list-checked primary">
											<li>Conference Hall </li>
											<li>Seminar Hall </li>
											<li>Library</li>
											<li>Workshops</li>
											<li>Seminar</li>
											
											
											</ul></div>`
    },
    commerce:{
      label:"Commerce",
      link:"/commerce",
      image1:"11.jpg",
      title1:"About the course",
      description1:`With the growing complexity of all commercial activities and 
        entry of multinationals, the need for systematic and efficient management
        practices has created a huge demand for component managers in all areas of 
        business like the organized sector of industry. The traditionally unorganized 
        sectors of agriculture and household industries are also realizing the need for 
        professional management. This has opened up limitless opportunities in diverse 
        spheres for the students of Commerce. `,
      image2:"12.jpg",
      title2:"Future Prospects",
      description2:`The programmes allow students to directly integrate management 
        knowledge, philosophy, skills and tools for a successful career in multinational 
        companies, industries, commercial organizations. Students can also pursue a career in 
        academics. These programmes will also guide students to go further for higher studies 
        and research.`,
      html:`<div class="details">
											  <h6>Course Offered </h6>
											<p class="m-b5"><b>B.Com -</b> Bachelor of Commerce </p>
										<h6>About the course</h6>
										<p>Three years full time program affiliated to MS University Saharanpur.</p>
										<p><b> Eligibility:</b> 10+2 with 40% marks for SC/ST &amp; 45% marks for others.</p>
                    </div>`
    },
    computer:{
    label:"Computer Application",
      link:"/computer",
      image1:"13.jpg",
      title1:"About the course",
      description1:`Information Technology has been the greatest agent of 
        transportation of technology and advancement of global economy. 
        It will definitely be having a bigger role to play in the coming years.
        It is changing every aspect of human life, be it communication, trade,
        manufacturing, services, culture, entertainment, education, research,
        defense or global security. IT covers a wide spectrum of issues. 
        It includes telecommunication, finance, banking revenue, commerce,
        electronics, human resources development, defense and rural development.`,
      image2:"14.jpg",
      title2:"Future Prospects",
      description2:`This programme is developed to train students for the growing IT
        industry. The students will be able to seek careers as Database Administrators, 
        System Analysts, Computer Programmers, Web Developers, Multimedia Developers,
        Communication Analysts or Network Managers.`,
      html:`<div class="details">
											  <h6>Course Offered </h6>
											<p class="m-b5"><b>BCA -</b> Bachelor of Computer Application </p>
										<h6>About the course</h6>
										<p>Three years full time program affiliated to MS University Saharanpur.</p>
										<p><b> Eligibility:</b> 10+2 with 40% marks for SC/ST &amp; 45% marks for others.</p>
										<h5 class="m-b5">Eligibility </h5>
											  <p>10+2 with 45% marks for others &amp; passing marks for SC/ST in any discipline with Maths at 10th level.</p>
											<h5 class="m-b5" id="info">Facilities  </h5>
										<ul class="list-checked primary">
											<li>Computer Labs </li>
											
											<li>Library</li>
											<li>Workshops</li>
											<li>Live Projects </li>
											
											
											</ul>
                      </div>`
    },
    arts:{
      label:"Arts & Humanities",
      link:"/arts",
      image1:"",
      title1:"About the course",
      description1:`The aim of the programs is to boost the candidate's knowledge and 
        skill level specially related with Hindi, Political Science, Geography, Sociology, 
        Home Science, Economics, English and so on, so that they can comprehend the scenario 
        rapidly changing world and tackle the obstacles with full potential to become a 
        successful person of the society.`,
      image2:"",
      title2:"Future Prospects",
      description2:`Courses at faculty of Arts provide opportunities to work as Historian,
        Economist, Educationist, Archaeologist, political leaders and strategist, Philosopher,
        Public Relation Executives, Journalist and so on. Students will have excellent career 
        opportunities in Indian administrative services too. They can also become teachers and
        research scholar in specific areas of interest.`,
      html:`<div class="details">
      
											  <h5> Course Offered</h5><h5>
												<p><b>BA -</b> Bachelor of Arts</p>
												</h5><h6>Course Type</h6>
												<p>Under  Graduate Programme<br>
												Three years full time program affiliated to MS University Saharanpur.</p>
												<h6>Eligibility </h6>
												<p>10+2 Pass.</p><p>

											  
										
										
										</p><h5 class="m-b5" id="civil">Subjects </h5>
										<ul class="list-checked primary">
											<li>Hindi. </li>
											<li>English . </li>
											<li>Political Science .</li>
											<li>Geography.</li>
											<li>Home Science.</li>
											<li>Physical Education .</li>
											<li>Economics .</li>
											<li>Education.</li>
										    <li>History .</li>
											<li>Sociology.</li>
											
										</ul></div>`
    }
  }

  return (
    <div className="home-page pages">
      <div className="admission-container">
      <Tab.Container id="admission-tabs" activeKey={`${key}`}>
        <Row>
          <Col sm={3}>
            <Nav variant="pills" className="flex-column menu-tab">
              {
               Object.entries(courses).map(([key, obj]) => {
                  return <Nav.Item>
                    <Nav.Link eventKey={key} href={obj.link}>{obj.label}</Nav.Link>
                  </Nav.Item>
                })
              }
            </Nav>
          </Col>

          <Col sm={9}>
            <Tab.Content>
              <Tab.Pane eventKey={`${key}`}>
                <Row>
                  <Col>
                    <div className="course-content">
                      {console.log({g:courses[key]})}
                      {
                        courses[key] ? <>
                          {
                            courses[key].title1 &&  <h2 className="c-title">{courses[key].title1}</h2>
                          }
                          {
                            courses[key].image1 &&  <img src={`images/courses/${courses[key].image1}`} alt={courses[key].label} className="course-img" />
                          }
                          {
                            courses[key].description1 &&  <div className="c-description">{courses[key].description1}</div>
                          }
                          {
                            courses[key].image2 &&  <img src={`images/courses/${courses[key].image2}`} alt={courses[key].image2} className="course-img" />
                          }
                          {
                            courses[key].title2 &&  <h2 className="c-title">{courses[key].title2}</h2>
                          }
                          {
                            courses[key].description2 &&  <div className="c-description">{courses[key].description2}</div>
                          }
                          {
                            courses[key].html &&  <div dangerouslySetInnerHTML={{ __html: courses[key].html }} />
                          }
                        </>
                        : null
                      }
                    </div>
                  </Col>
                </Row>
              </Tab.Pane>
            </Tab.Content>
          </Col>
        </Row>
      </Tab.Container>
    </div>
    </div>
  );
};

export default AllCourses;