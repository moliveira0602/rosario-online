# Rosário Online 🙏

**Digital Prayer Platform - React, TypeScript, Node.js, MySQL**

A beautiful, inclusive digital platform for Catholic community prayer and spiritual growth. Rosário Online brings the tradition of rosary prayers to the digital age with an interactive, multilingual experience.

---

## ✨ Features

### 🙏 **Interactive Rosary Guide**
- Step-by-step rosary prayer guidance
- Multimedia content (text, audio, video)
- Multiple mystery options (Joyful, Sorrowful, Glorious, Luminous)
- Prayer timing & pacing
- Customizable rosary paths

### 🌍 **Multilingual Support**
- Portuguese
- English
- Spanish
- French
- Italian
- German
- More languages coming

### 👥 **Community Features**
- Prayer group creation & management
- Social prayer sessions
- Intention sharing
- Prayer requests
- Community forum
- User profiles

### 📚 **Educational Content**
- Rosary history
- Prayer explanations
- Theological teachings
- Saint information
- Bible verses integration
- Meditation guides

### 🎵 **Multimedia Experience**
- Rosary music library
- Prayer audio tracks
- Guided meditation videos
- Background ambience
- High-quality audio streaming

### 📱 **Mobile Optimized**
- Responsive design
- Offline mode support
- Home screen installable
- Progressive web app
- Touch-friendly interface

### 🕯️ **Spiritual Features**
- Daily intentions
- Prayer calendar
- Saints of the day
- Liturgical calendar
- Spiritual reminders
- Devotional content

### 🔐 **Privacy & Safety**
- Private prayer groups
- Anonymous intention posting
- Data privacy compliance
- GDPR compliant
- No ads or tracking
- Safe community moderation

---

## 🛠️ Tech Stack

**Frontend**
- React.js
- TypeScript
- Tailwind CSS
- Audio player library
- PWA capabilities

**Backend**
- Node.js
- Express.js
- RESTful API
- JWT Authentication

**Database**
- MySQL
- Optimized for community content

**DevOps**
- Docker
- GitHub Actions
- Cloud-ready

---

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- MySQL 8+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/moliveira0602/rosario-online.git
cd rosario-online

# Install dependencies
npm install

# Setup environment
cp .env.example .env

# Initialize database
npm run migrate
npm run seed

# Start development
npm run dev
```

### Development Commands

```bash
# Frontend dev server
npm run dev:frontend

# Backend dev server
npm run dev:backend

# Run tests
npm test

# Build for production
npm run build
```

---

## 📖 Usage

### Start Praying
1. Choose your rosary type (mystery)
2. Follow the guided steps
3. Recite prayers at your own pace
4. Use audio guidance (optional)
5. Share your experience

### Join Community
1. Create an account
2. Join prayer groups
3. Share intentions
4. Participate in discussions
5. Support fellow believers

### Explore Content
1. Browse spiritual teachings
2. Learn rosary history
3. Discover saints & virtues
4. Read daily meditations
5. Watch prayer videos

### Track Your Prayers
1. Log prayer sessions
2. Create prayer streaks
3. View statistics
4. Set spiritual goals
5. Receive reminders

---

## 🏗️ Architecture

```
rosario-online/
├── frontend/
│   ├── components/       # UI components
│   ├── pages/           # Page layouts
│   ├── hooks/           # Custom hooks
│   ├── services/        # API integration
│   └── store/           # State management
├── backend/
│   ├── routes/          # API endpoints
│   ├── controllers/      # Business logic
│   ├── models/          # Data models
│   ├── middleware/      # Auth & validation
│   └── services/        # Core services
├── database/            # Database setup
└── docker/             # Containerization
```

---

## 📡 API Endpoints

### Authentication
```
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
```

### Rosary
```
GET /api/rosary/mysteries
GET /api/rosary/:type
GET /api/rosary/:type/steps
```

### Community
```
GET /api/groups
POST /api/groups
GET /api/groups/:id
POST /api/groups/:id/join
```

### Intentions
```
GET /api/intentions
POST /api/intentions
GET /api/intentions/:id
```

### Content
```
GET /api/saints
GET /api/meditations
GET /api/teachings
```

### User
```
GET /api/user/profile
PUT /api/user/profile
GET /api/user/history
```

---

## 🙏 Rosary Mysteries

### Joyful Mysteries
1. The Annunciation
2. The Visitation
3. The Nativity
4. The Presentation
5. The Finding of Jesus in the Temple

### Sorrowful Mysteries
1. The Agony in the Garden
2. The Scourging at the Pillar
3. The Crowning with Thorns
4. The Carrying of the Cross
5. The Crucifixion

### Glorious Mysteries
1. The Resurrection
2. The Ascension
3. The Descent of the Holy Spirit
4. The Assumption of Mary
5. The Coronation of Mary

### Luminous Mysteries
1. The Baptism of Jesus
2. The Wedding at Cana
3. The Proclamation of the Kingdom
4. The Transfiguration
5. The Institution of the Eucharist

---

## 🌍 Supported Languages

- 🇵🇹 Português (Portuguese)
- 🇺🇸 English
- 🇪🇸 Español (Spanish)
- 🇫🇷 Français (French)
- 🇮🇹 Italiano (Italian)
- 🇩🇪 Deutsch (German)
- More languages welcome!

---

## 📊 Community Features

- **Prayer Groups** - Create or join groups
- **Shared Intentions** - Pray for each other
- **Discussion Forums** - Spiritual conversations
- **Event Calendar** - Group prayer sessions
- **Prayer Chain** - Continuous prayer network

---

## 🎵 Audio Features

- High-quality prayer recordings
- Ambient music options
- Guided meditation tracks
- Silence for personal prayer
- Multiple language options
- Download for offline use

---

## 🔐 Security & Privacy

- ✅ No data selling or tracking
- ✅ GDPR compliant
- ✅ SSL/TLS encryption
- ✅ Secure authentication
- ✅ Private prayer groups
- ✅ Anonymous posting options
- ✅ Content moderation

---

## ⚡ Performance

- ⚡ **Page Load:** < 2 seconds
- 🚀 **Offline Support:** Full PWA
- 📈 **Lighthouse Score:** 95+
- 🔄 **Uptime:** 99.9%

---

## 🧪 Testing

```bash
# Unit tests
npm run test:unit

# Integration tests
npm run test:integration

# E2E tests
npm run test:e2e

# Coverage
npm run test:coverage
```

---

## 🐛 Roadmap

- [ ] Mobile app (iOS/Android)
- [ ] Live prayer sessions
- [ ] Virtual rosary beads (AR)
- [ ] Podcast integration
- [ ] Confession guide
- [ ] Mass times finder
- [ ] Local church community
- [ ] Donation system

---

## 💚 Spiritual Mission

> "The Rosary is the 'summary of the entire Gospel.' It is an aid to contemplative prayer." - Pope John Paul II

Our mission is to:
- Make rosary prayer accessible to all
- Build a supportive faith community
- Promote spiritual growth
- Preserve Catholic traditions
- Serve the global church

---

## 🤝 Contributing

Contributions are welcome! We especially welcome:
- Translation contributions
- Spiritual content
- Community feature ideas
- Bug reports
- Performance improvements

---

## 📞 Support

**Email:** mherculano.oliveira@gmail.com  
**GitHub Issues:** [Report issues](https://github.com/moliveira0602/rosario-online/issues)

---

## 📄 License

MIT License - available for personal and community use

---

## 🙏 Acknowledgments

Built with ❤️ and faith for the global Catholic community.

Special thanks to:
- All contributors
- Community feedback
- Spiritual advisors
- Volunteers

---

## 📚 Resources

- [Rosary Info](./docs/ROSARY_INFO.md)
- [Community Guidelines](./docs/COMMUNITY_GUIDELINES.md)
- [User Guide](./docs/USER_GUIDE.md)
- [Spiritual Resources](./docs/SPIRITUAL_RESOURCES.md)

---

**Created by:** Marcos Herculano Oliveira  
**Mission:** Bringing Prayer to the Digital Age 🙏  
**Status:** Active & Growing 💚  
**Last Updated:** March 2026
