import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-wedding-rose to-wedding-sage">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="text-2xl font-serif text-wedding-gold">
              Sarah & Michael
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 hover:text-wedding-gold transition-colors">Home</a>
              <a href="#story" className="text-gray-700 hover:text-wedding-gold transition-colors">Our Story</a>
              <a href="#details" className="text-gray-700 hover:text-wedding-gold transition-colors">Wedding Details</a>
              <a href="#rsvp" className="text-gray-700 hover:text-wedding-gold transition-colors">RSVP</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main>
        <section id="home" className="relative py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-serif text-wedding-gold mb-6">
              Sarah & Michael
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8">
              Are getting married!
            </p>
            <div className="text-lg text-gray-600 mb-12">
              <p>Saturday, June 15th, 2024</p>
              <p>St. Mary's Cathedral, New York</p>
            </div>
            <div className="space-x-4">
              <button className="btn-primary">
                RSVP Now
              </button>
              <button className="btn-secondary">
                View Details
              </button>
            </div>
          </div>
        </section>

        {/* Our Story Section */}
        <section id="story" className="py-20 bg-white/50">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-4xl font-serif text-center text-wedding-gold mb-12">
              Our Story
            </h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-lg text-gray-700 mb-6">
                  We met in the spring of 2019 at a coffee shop in downtown Manhattan. 
                  Sarah was studying for her final exams, and Michael was working on his 
                  latest project. A spilled coffee led to an apology, which led to a 
                  conversation, which led to a first date.
                </p>
                <p className="text-lg text-gray-700">
                  Four years later, we're excited to celebrate our love with all of you 
                  on our special day. We can't wait to start this new chapter together!
                </p>
              </div>
              <div className="bg-wedding-dusty/20 p-8 rounded-lg">
                <blockquote className="text-xl font-serif text-wedding-gold italic">
                  "Love is not about how many days, months, or years you have been together. 
                  It's all about how much you love each other every single day."
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* Wedding Details Section */}
        <section id="details" className="py-20">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-4xl font-serif text-center text-wedding-gold mb-12">
              Wedding Details
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-white/70 p-8 rounded-lg shadow-sm">
                  <h3 className="text-2xl font-serif text-wedding-gold mb-4">Ceremony</h3>
                  <p className="text-gray-700 mb-2">Saturday, June 15th, 2024</p>
                  <p className="text-gray-700 mb-2">4:00 PM</p>
                  <p className="text-gray-700">St. Mary's Cathedral</p>
                  <p className="text-gray-700">123 Cathedral Ave, New York, NY</p>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-white/70 p-8 rounded-lg shadow-sm">
                  <h3 className="text-2xl font-serif text-wedding-gold mb-4">Reception</h3>
                  <p className="text-gray-700 mb-2">Saturday, June 15th, 2024</p>
                  <p className="text-gray-700 mb-2">6:00 PM</p>
                  <p className="text-gray-700">The Grand Ballroom</p>
                  <p className="text-gray-700">456 Park Avenue, New York, NY</p>
                </div>
              </div>
              <div className="text-center">
                <div className="bg-white/70 p-8 rounded-lg shadow-sm">
                  <h3 className="text-2xl font-serif text-wedding-gold mb-4">Dress Code</h3>
                  <p className="text-gray-700 mb-2">Cocktail Attire</p>
                  <p className="text-gray-700 mb-2">Semi-formal</p>
                  <p className="text-gray-700">Please avoid white</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* RSVP Section */}
        <section id="rsvp" className="py-20 bg-white/50">
          <div className="max-w-2xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-serif text-wedding-gold mb-8">
              RSVP
            </h2>
            <p className="text-lg text-gray-700 mb-8">
              Please let us know if you'll be joining us for our special day!
            </p>
            <button className="btn-primary text-lg px-8 py-4">
              RSVP Here
            </button>
            <p className="text-sm text-gray-600 mt-4">
              Please respond by May 1st, 2024
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-wedding-dusty/30 py-8">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-gray-700">
            Made with ❤️ for Sarah & Michael
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
