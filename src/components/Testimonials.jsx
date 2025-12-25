import React, { useState } from 'react'

const testimonials = [
  {
    name: 'Sophie Martin',
    role: 'Chef d\'entreprise',
    location: 'Paris',
    avatar: 'SM',
    rating: 5,
    text: 'Un accompagnement exceptionnel ! Grâce aux conseils de KAP Patrimoine, j\'ai pu optimiser ma fiscalité et préparer sereinement ma retraite. Une vraie expertise et une écoute remarquable.',
  },
  {
    name: 'Jean Dupont',
    role: 'Cadre supérieur',
    location: 'Lyon',
    avatar: 'JD',
    rating: 5,
    text: 'Je recommande vivement ! Approche personnalisée, transparence totale et solutions adaptées à mes objectifs. Mon patrimoine est désormais bien structuré et optimisé.',
  },
  {
    name: 'Marie Leclerc',
    role: 'Profession libérale',
    location: 'Bordeaux',
    avatar: 'ML',
    rating: 5,
    text: 'Professionnel, réactif et de très bon conseil. J\'ai enfin trouvé un conseiller en qui j\'ai confiance pour gérer mon patrimoine sur le long terme. Excellente collaboration !',
  },
  {
    name: 'Pierre Bernard',
    role: 'Retraité',
    location: 'Toulouse',
    avatar: 'PB',
    rating: 5,
    text: 'Accompagnement irréprochable pour la transmission de mon patrimoine à mes enfants. Stratégie fiscale optimale et explications claires. Je suis très satisfait du résultat.',
  },
]

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section id="testimonials" className="py-20 md:py-32 bg-gradient-to-b from-gray-50 to-white">
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="inline-block px-4 py-2 bg-gold-100 text-gold-700 rounded-full text-sm font-semibold mb-4">
            Témoignages
          </span>
          <h2 className="section-title">
            Ils Nous Ont Fait{' '}
            <span className="gradient-text">Confiance</span>
          </h2>
          <p className="section-subtitle mt-6">
            Découvrez les retours d'expérience de nos clients satisfaits.
          </p>
        </div>

        {/* Desktop Grid View */}
        <div className="hidden md:grid md:grid-cols-2 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Rating Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-gold-500"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                "{testimonial.text}"
              </p>

              {/* Author Info */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white font-bold">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-600">
                    {testimonial.role} • {testimonial.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Carousel View */}
        <div className="md:hidden mb-12">
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            {/* Rating Stars */}
            <div className="flex gap-1 mb-6 justify-center">
              {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                <svg
                  key={i}
                  className="w-5 h-5 text-gold-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>

            {/* Testimonial Text */}
            <p className="text-gray-700 text-lg leading-relaxed mb-6 italic text-center">
              "{testimonials[activeIndex].text}"
            </p>

            {/* Author Info */}
            <div className="flex items-center gap-4 justify-center">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white font-bold">
                {testimonials[activeIndex].avatar}
              </div>
              <div>
                <div className="font-semibold text-gray-900">
                  {testimonials[activeIndex].name}
                </div>
                <div className="text-sm text-gray-600">
                  {testimonials[activeIndex].role} • {testimonials[activeIndex].location}
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === activeIndex
                    ? 'bg-primary-600 w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Voir le témoignage ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-gray-200">
          <div className="text-center animate-fade-in">
            <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">
              500+
            </div>
            <div className="text-gray-600 font-medium">Clients Accompagnés</div>
          </div>
          <div className="text-center animate-fade-in animation-delay-200">
            <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">
              98%
            </div>
            <div className="text-gray-600 font-medium">Satisfaction Client</div>
          </div>
          <div className="text-center animate-fade-in animation-delay-400">
            <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">
              15+
            </div>
            <div className="text-gray-600 font-medium">Années d'Expérience</div>
          </div>
          <div className="text-center animate-fade-in animation-delay-600">
            <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">
              24/7
            </div>
            <div className="text-gray-600 font-medium">Support Disponible</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
