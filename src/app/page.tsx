import { Mail, Phone, MapPin, Github, Calendar, Briefcase, Download, Send } from "lucide-react";
import Image from "next/image";
import styles from "./page.module.scss";

export default function Home() {
  return (
    <div className={styles.pageContainer}>
      <main className={styles.mainContent}>
        
        {/* Header Section */}
        <div className={styles.header}>
          <div className={styles.headerContent}>
            <div className={styles.headerLeft}>
              <div className={styles.photoContainer}>
                <Image
                  src="/photo.jpg"
                  alt="Городничук Игорь"
                  width={150}
                  height={150}
                  className={styles.photo}
                  priority
                />
              </div>
              <div>
                <h1 className={styles.name}>Городничук Игорь Сергеевич</h1>
                <h2 className={styles.title}>Фронтенд-разработчик</h2>
                <div className={styles.infoTags}>
                  <span className={styles.infoTag}>
                    <Briefcase className="w-4 h-4" />
                    Программист, разработчик
                  </span>
                  <span className={styles.infoTag}>
                    <Calendar className="w-4 h-4" />
                    16 декабря 2002
                  </span>
                </div>
              </div>
            </div>
            
            {/* Contact Info */}
            <div className={styles.contactInfo}>
              <a href="tel:+375298041029">
                <Phone className="w-4 h-4" />
                +375 29 804-10-29
              </a>
              <a href="mailto:gorodni4uk.igor@mail.ru">
                <Mail className="w-4 h-4" />
                gorodni4uk.igor@mail.ru
              </a>
              <a href="https://t.me/undenfined" target="_blank" rel="noopener noreferrer">
                <Send className="w-4 h-4" />
                @undenfined
              </a>
              <div>
                <MapPin className="w-4 h-4" />
                Брест, Беларусь
              </div>
              <a href="https://github.com/Kru3en" target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4" />
                github.com/Kru3en
              </a>
            </div>
          </div>
        </div>

        <div className={styles.gridContainer}>
          
          {/* Left Column (Skills, etc.) */}
          <div className={styles.leftColumn}>
            
            {/* Skills */}
            <section className="mb-8">
              <h3 className={styles.sectionTitle}>Навыки</h3>
              <div className={styles.tagList}>
                {[
                  "JavaScript", "TypeScript", "React", "Next.js", "Node.js", 
                  "MongoDB", "HTML5", "CSS3", "Zustand", 
                  "PostgreSQL", "SQLite", "Git", "Docker", "Vite",
                  "Styled Components", "REST API", "npm"
                ].map((skill) => (
                  <span key={skill} className={styles.tag}>
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            {/* Languages */}
            <section className="mb-8">
              <h3 className={styles.sectionTitle}>Языки</h3>
              <ul className={styles.list}>
                <li className={styles.listItem}>
                  <span className="font-medium">Русский</span>
                  <span className="text-gray-500">Родной</span>
                </li>
              </ul>
            </section>

            {/* Work Preferences */}
            <section className="mb-8">
              <h3 className={styles.sectionTitle}>Условия</h3>
              <div className={styles.conditions}>
                <div>
                  <p className={styles.conditionsLabel}>Занятость:</p>
                  <p>Полная, частичная, проектная, стажировка</p>
                </div>
                <div>
                  <p className={styles.conditionsLabel}>Формат:</p>
                  <p>Офис, удаленно, гибрид</p>
                </div>
                <div>
                  <p className={styles.conditionsLabel}>Переезд:</p>
                  <p>Не готов</p>
                </div>
                <div>
                  <p className={styles.conditionsLabel}>Командировки:</p>
                  <p>Готов</p>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column (Experience, Education) */}
          <div className={styles.rightColumn}>
            
            {/* Experience */}
            <section className="mb-10">
              <h3 className={styles.sectionTitleIcon}>
                <div className={styles.iconWrapper}>
                  <Briefcase className="w-5 h-5" />
                </div>
                Опыт работы
              </h3>

              <div className={styles.timelineItem}>
                <div className={styles.timelineDot}></div>
                <h4 className={styles.jobTitle}>Full Stack Developer (Стажировка)</h4>
                <div className={styles.jobMeta}>
                  <span className={styles.companyName}>Webdad</span>
                  <span>Декабрь 2024 — Февраль 2025</span>
                </div>
                <div className={styles.description}>
                  <ul>
                    <li>Разработка веб-приложения на <strong>Next.js</strong>.</li>
                    <li>Настройка <strong>CI/CD</strong> для автоматического деплоя на сервер.</li>
                    <li>Настройка переадресации на сервер через <strong>Nginx</strong>.</li>
                  </ul>
                </div>
              </div>

              <div className={styles.timelineItem}>
                <div className={`${styles.timelineDot} ${styles.gray}`}></div>
                <h4 className={styles.jobTitle}>Pet-проекты & Фриланс</h4>
                <div className={styles.jobMeta}>
                  <span>2022 — Наст. время</span>
                </div>
                <div className={styles.description}>
                  <ul>
                    <li>Разработка Telegram-ботов на <strong>Node.js</strong>.</li>
                    <li>Верстка адаптивных веб-сайтов (HTML/CSS/JS).</li>
                    <li>Создание SPA приложений с использованием React.</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Education */}
            <section className="mb-10">
              <h3 className={styles.sectionTitleIcon}>
                <div className={styles.iconWrapper}>
                  <Download className="w-5 h-5" />
                </div>
                Образование
              </h3>

              <div className={styles.educationItem}>
                <h4 className={styles.educationTitle}>ЧУО &quot;Колледж бизнеса и права&quot;</h4>
                <div className="text-sm text-gray-500 mb-1">Брест | Среднее специальное</div>
                <div className="text-gray-700 font-medium">Техник-программист</div>
              </div>

              <div>
                <h4 className="text-base font-bold text-gray-900 mb-2">Курсы и самообразование</h4>
                <ul className={styles.courseList}>
                  <li className={styles.courseItem}>
                    <div className={styles.courseDot}></div>
                    <div>
                      <span className="font-semibold block">The Rolling Scopes School (RSSchool)</span>
                      JavaScript/Frontend Course
                    </div>
                  </li>
                  <li className={styles.courseItem}>
                    <div className={styles.courseDot}></div>
                    <div>
                      <span className="font-semibold block">Code Basics</span>
                      <a href="https://code-basics.com/ru/languages/html" className="text-blue-600 hover:underline">HTML/CSS Course</a>
                    </div>
                  </li>
                  <li className={styles.courseItem}>
                    <div className={styles.courseDot}></div>
                    <div>
                      <span className="font-semibold block">Learn.javascript.ru</span>
                      Углубленное изучение JavaScript
                    </div>
                  </li>
                </ul>
              </div>
            </section>

          </div>
        </div>
      </main>
      
      {/* Footer / Print message */}
      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} Городничук Игорь. Created with Next.js & SASS.</p>
      </footer>
    </div>
  );
}

