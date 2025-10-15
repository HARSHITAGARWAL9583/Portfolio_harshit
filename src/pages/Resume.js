

function Resume() {
  return (
    <div className="w-full min-h-screen bg-[#e6dace] mt-20">
      <div className="max-w-6xl mx-auto px-4">
        {/* Heading */}
        <div className="flex items-center justify-center py-20 gap-4">
          <div className="w-8 h-8 bg-blue-500 rounded-full text-center"></div>
          <h1 className="text-center text-4xl font-bold">RESUME</h1>
        </div>

        <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-bold">Experience</h1>
            <a
               href="https://drive.google.com/uc?export=download&id=1zOxU4Fbd0cnAWghRLSI2345XTlOnNL_N"
               download
            >
              <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
                DOWNLOAD CV
              </button>
            </a>
          </div>

          {/* Basic Info */}
          <div className="mb-8 text-gray-800">
            <h2 className="text-2xl font-bold mb-2">Harshit Agarwal</h2>
            <p>📍 Meerut</p>
            <p>📧 Email: <span className="font-medium">9758505709</span></p>
            <p>
              🔗
              <a
                href="https://www.linkedin.com/in/harshit-agarwal-a7586a301/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline mx-1"
              >
                LinkedIn
              </a>
              |
              <a
                href="https://github.com/harshitagarwal9583"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-800 underline mx-1"
              >
                GitHub
              </a>
              |
              <a
                href="https://www.geeksforgeeks.org/user/harshitagaif8q/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-600 underline mx-1"
              >
                GFG
              </a>
            </p>
          </div>

          {/* Education */}
          <div className="mb-10">
            <h2 className="text-xl font-semibold border-b-2 border-blue-500 inline-block mb-4">
              Education
            </h2>
            <ul className="space-y-4">
              <li>
                <p className="font-bold">
                  Meerut Institute of Engineering and Technology
                </p>
                <p>B.Tech, Computer Science and Engineering (Aug 2022 – July 2026)</p>
                <p>CGPA: 7.6/10</p>
              </li>
              <li>
                <p className="font-bold">Rishabh Academy (CBSE) – 2022</p>
                <p>12th (Senior Secondary Examination) | Percentage: 74%</p>
              </li>
              <li>
                <p className="font-bold">Rishabh Academy (CBSE) – 2020</p>
                <p>10th (Secondary Examination) | Percentage: 65%</p>
              </li>
            </ul>
          </div>

          {/* Experience */}
          <div className="mb-10">
            <h2 className="text-xl font-semibold border-b-2 border-blue-500 inline-block mb-4">
              Experience
            </h2>
            <div>
              <p className="font-bold">
                Generative AI Intern | EduSkills (July 2024 – Sept 2024)
              </p>
              <p>Curriculum Provided by: Google Cloud Certification</p>
              <ul className="list-disc ml-6 mt-2 space-y-1">
                <li>Frontend Creator of a new portal.</li>
                <li>Wrote a script to analyse parsed data efficiently.</li>
              </ul>
            </div>
          </div>

          {/* Technical Skills */}
          <div className="mb-10">
            <h2 className="text-xl font-semibold border-b-2 border-blue-500 inline-block mb-4">
              Technical Skills
            </h2>
            <p>
              <span className="font-bold">Languages:</span> Java, Python, C
            </p>
            <p>
              <span className="font-bold">Miscellaneous:</span> Data Structures,
              Algorithms, OOP, Problem Solving
            </p>
            <p>
              <span className="font-bold">Web Technologies:</span> HTML, CSS,
              JavaScript, React, MySQL, JDBC
            </p>
          </div>

          {/* Projects */}
          <div className="mb-10">
            <h2 className="text-xl font-semibold border-b-2 border-blue-500 inline-block mb-4">
              Projects
            </h2>
            <ul className="list-disc ml-6 space-y-3">
              <li>
                <span className="font-bold">
                  RAG-CHATBOT | LangChain + FAISS
                </span>
                <p className="ml-4 text-gray-700">
                  FAQ chatbot that pulls the best answers using FAISS similarity
                  search with embeddings. Built UI in Streamlit.
                </p>
              </li>
              <li>
                <span className="font-bold">
                  Employee Management System | Java + JDBC + MySQL
                </span>
                <p className="ml-4 text-gray-700">
                  Desktop-based record system supporting CRUD operations,
                  designed for smooth data management.
                </p>
              </li>
              <li>
                <span className="font-bold">
                  Mini Projects | HTML + CSS + JS + React
                </span>
                <p className="ml-4 text-gray-700">
                  Random GIF, Tic-Tac-Toe, Stopwatch, Calculator,
                  Password-generator.
                </p>
              </li>
            </ul>
          </div>

          {/* Certifications */}
          <div className="mb-10">
            <h2 className="text-xl font-semibold border-b-2 border-blue-500 inline-block mb-4">
              MOOC Certifications
            </h2>
            <ul className="list-disc ml-6 space-y-1">
              <li>Learning Full Stack Development – Infosys</li>
              <li>Web Development for Beginners – Simplilearn</li>
              <li>SQL Intermediate – HackerRank</li>
              <li>Java (Core) – NavBharat</li>
            </ul>
          </div>

          {/* Achievements */}
          <div>
            <h2 className="text-xl font-semibold border-b-2 border-blue-500 inline-block mb-4">
              Achievements
            </h2>
            <ul className="list-disc ml-6 space-y-1">
              <li>
                Participated in “HACKATHON HAVOC” — 36 Hours Hackathon Event.
              </li>
              <li>Secured 3rd Rank in Numeral Numex Quiz Competition.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Resume;
