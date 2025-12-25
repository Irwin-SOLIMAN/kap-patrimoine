import React from 'react'

const About = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-white">
      <div className="section-container">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <div className="relative animate-fade-in">
            <div className="relative z-10">
              <img
                src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='700' viewBox='0 0 600 700'%3E%3Crect fill='%233d51f5' width='600' height='700' rx='20'/%3E%3Ctext x='50%25' y='50%25' font-size='24' fill='white' text-anchor='middle' dominant-baseline='middle' font-family='Arial'%3EPhoto Professionnel%3C/text%3E%3C/svg%3E"
                alt="Conseiller en gestion de patrimoine"
                className="rounded-2xl shadow-2xl w-full"
                loading="lazy"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -bottom-6 -right-6 w-full h-full bg-gradient-to-br from-gold-400 to-gold-600 rounded-2xl -z-10" />
          </div>

          {/* Content Side */}
          <div className="space-y-6 animate-fade-in-up">
            <div>
              <span className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4">
                À Propos
              </span>
              <h2 className="section-title">
                Votre Expert en{' '}
                <span className="gradient-text">Gestion de Patrimoine</span>
              </h2>
            </div>

            <p className="text-lg text-gray-700 leading-relaxed">
              Fort de plus de <strong>15 ans d'expérience</strong> dans le conseil patrimonial,
              j'accompagne les particuliers et les professionnels dans la construction,
              l'optimisation et la transmission de leur patrimoine.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed">
              Ma mission : vous offrir une <strong>vision globale et personnalisée</strong> de
              votre situation patrimoniale pour vous permettre d'atteindre vos objectifs de vie
              en toute sérénité.
            </p>

            {/* Key Points */}
            <div className="space-y-4 pt-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-900 mb-1">
                    Certifications & Agrément
                  </h3>
                  <p className="text-gray-600">
                    Conseiller en Investissements Financiers (CIF) agréé, inscription ORIAS
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gold-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-gold-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-900 mb-1">
                    Approche Personnalisée
                  </h3>
                  <p className="text-gray-600">
                    Chaque client est unique. Solutions sur-mesure adaptées à votre situation
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-900 mb-1">
                    Transparence & Éthique
                  </h3>
                  <p className="text-gray-600">
                    Indépendance totale, rémunération transparente, conseil en toute objectivité
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-6">
              <a href="#contact" className="btn-primary inline-flex">
                Échanger sur Votre Projet
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
