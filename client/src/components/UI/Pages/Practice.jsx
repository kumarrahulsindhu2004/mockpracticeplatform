"use client"

import { useNavigate } from "react-router-dom"
import "./Practice.css"

function Practice() {
  const navigate = useNavigate()

  const subjects = [
    {
      id: 1,
      name: "Mathematics",
      description: "Algebra, geometry, statistics, and calculus",
      icon: "📊",
      color: "blue",
      status: "active",
      slug: "mathematics",
    },
    {
      id: 2,
      name: "General Knowledge",
      description: "Current affairs, history, geography, and more",
      icon: "🌍",
      color: "green",
      status: "active",
      slug: "general-knowledge",
    },
    {
      id: 3,
      name: "Reasoning",
      description: "Logical and analytical reasoning skills",
      icon: "🧠",
      color: "purple",
      status: "active",
      slug: "reasoning",
    },
    {
      id: 4,
      name: "Aptitude",
      description: "Quantitative aptitude and problem solving",
      icon: "🎯",
      color: "orange",
      status: "active",
      slug: "aptitude",
    },
    {
      id: 5,
      name: "English",
      description: "Grammar, vocabulary, and comprehension",
      icon: "📚",
      color: "red",
      status: "active",
      slug: "english",
    },
    {
      id: 6,
      name: "Computer Science",
      description: "Programming concepts and data structures",
      icon: "💻",
      color: "teal",
      status: "active",
      slug: "computer-science",
    },
  ]

  const handleStartPractice = (subject) => {
    navigate(`/practice/${subject.slug}`)
  }

  return (
    <div className="practice-container">
      <div className="practice-header">
        <h1>Your Preparation</h1>
        <p>Choose your subject and start practicing to improve your skills</p>
      </div>

      <div className="subjects-grid">
        {subjects.map((subject) => (
          <div key={subject.id} className={`subject-card ${subject.color} ${subject.status}`}>
            <div className="card-header">
              <span className="subject-label">PREPARE BY TOPICS</span>
              <div className="subject-icon">
                <span className="icon">{subject.icon}</span>
              </div>
            </div>

            <div className="card-content">
              <h3 className="subject-name">{subject.name}</h3>
              <p className="subject-description">{subject.description}</p>
            </div>

            <div className="card-actions">
              <button className="start-practice-btn" onClick={() => handleStartPractice(subject)}>
                Start Practice
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Practice
