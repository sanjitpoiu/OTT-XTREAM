import React, { useState, useEffect, createContext, useContext } from 'react';
import './App.css';
import toast, { Toaster } from 'react-hot-toast';
import { Components } from './Components';
import { Footer } from "./components/ui/footer";
import { 
  MyListModal, 
  LanguagePreferencesModal, 
  WatchHistoryModal, 
  ActivateTvModal, 
  DownloadAppModal, 
  HelpCenterModal 
} from "./components/ui/MenuModals";
import { Play, Github, Twitter, Linkedin, Mail, ChevronRight } from "lucide-react";
import ProfileSelection from "./components/ui/ProfileSelection";
import Auth from "./components/ui/Auth";
import DevicesPage from "./components/ui/DevicesPage";
import maidaanData from './maidaan.json';

const TMDB_API_KEY = 'c8dea14dc917687ac631a52620e4f7ad';
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';
const TMDB_BACKDROP_BASE_URL = 'https://image.tmdb.org/t/p/original';

import { ThemeContext, UserContext, useTheme, useUser } from './contexts';

const {
  Navbar,
  HeroSection,
  ContentRow,
  MovieModal,
  LoadingSpinner,
  SearchModal,
  SoundtracksSection,
  ActorSection,
  NotificationCenter,
  SmartCategories,
  ContinueWatching,
  AIRecommendations,
  Sidebar,
  CreatorDashboard,
  AdminDashboard,
  ViewAllModal
} = Components;

const animeMovies = [
  {
    id: 90001,
    title: "My Hero Academia",
    poster_path: "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=400&auto=format&fit=crop",
    backdrop_path: "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1200&auto=format&fit=crop",
    overview: "In a world where most of the human population possesses superpowers, quirks are the norm. Izuku Midoriya dreams of becoming a Hero.",
    custom_badge: "SEASON 4",
    vote_average: 8.5,
    release_date: "2016-04-03"
  },
  {
    id: 90002,
    title: "Dandadan",
    poster_path: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=400&auto=format&fit=crop",
    backdrop_path: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=1200&auto=format&fit=crop",
    overview: "An occult-obsessed boy and a girl from a family of spirit mediums clash over aliens and ghosts in this mind-bending adventure.",
    custom_badge: "NEW SHOW",
    vote_average: 8.9,
    release_date: "2024-10-04"
  },
  {
    id: 90003,
    title: "Hunter x Hunter",
    poster_path: "https://images.unsplash.com/photo-1541562232579-512a21360020?q=80&w=400&auto=format&fit=crop",
    backdrop_path: "https://images.unsplash.com/photo-1541562232579-512a21360020?q=80&w=1200&auto=format&fit=crop",
    overview: "Gon Freecss aspires to become a Hunter, an exceptional being capable of greatness, to find his father who abandoned him.",
    custom_badge: "NEW SEASON",
    vote_average: 9.0,
    release_date: "2011-10-02"
  },
  {
    id: 90004,
    title: "Demon Slayer",
    poster_path: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=400&auto=format&fit=crop",
    backdrop_path: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop",
    overview: "Tanjirou Kamado fights demons to save his sister Nezuko and avenge his family in a beautifully animated journey.",
    custom_badge: "SEASON 4",
    vote_average: 8.7,
    release_date: "2019-04-06"
  },
  {
    id: 90005,
    title: "Spy x Family",
    poster_path: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=400&auto=format&fit=crop",
    backdrop_path: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1200&auto=format&fit=crop",
    overview: "A spy on an undercover mission marries a professional assassin and adopts a telepathic child as part of his cover story.",
    custom_badge: "SEASON 2",
    vote_average: 8.6,
    release_date: "2022-04-09"
  },
  {
    id: 90006,
    title: "Re:ZERO",
    poster_path: "https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?q=80&w=400&auto=format&fit=crop",
    backdrop_path: "https://images.unsplash.com/photo-1560169897-fc0cdbdfa4d5?q=80&w=1200&auto=format&fit=crop",
    overview: "Subaru Natsuki is suddenly summoned to another world, where he discovers he has the ability to rewind time by dying.",
    custom_badge: "SEASON 3",
    vote_average: 8.4,
    release_date: "2016-04-04"
  }
];

function App() {
  // Current logged in user
  const [currentUser, setCurrentUser] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const portal = params.get('portal');
    if (portal === 'admin' || portal === 'creator' || portal === 'superadmin') {
      const saved = localStorage.getItem('currentUser');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.role === portal || (portal === 'creator' && parsed.role === 'admin')) return parsed;
      }
      return null;
    }

    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  // Theme state
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  // Main app state
  const [movies, setMovies] = useState({
    trending: [],
    popular: [],
    topRated: [],
    action: [],
    comedy: [],
    horror: [],
    romance: [],
    documentary: [],
    asian: [],
    aiRecommended: [],
    continueWatching: [],
    comfortMovies: [],
    weekendBinge: [],
    hiddenGems: []
  });

  const [featuredMovie, setFeaturedMovie] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showMyListModal, setShowMyListModal] = useState(false);
  const [showLangModal, setShowLangModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [showTvModal, setShowTvModal] = useState(false);
  const [showAppModal, setShowAppModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [viewAllCategory, setViewAllCategory] = useState(null);
  const [showSearch, setShowSearch] = useState(false);
  const [showSoundtracks, setShowSoundtracks] = useState(false);
  const [showActors, setShowActors] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searchResults, setSearchResults] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentSection, setCurrentSection] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const portal = params.get('portal');
    if (portal === 'superadmin') return 'admin-dashboard';
    if (portal === 'admin' || portal === 'creator') return 'creator-dashboard';

    const savedRole = localStorage.getItem('activeWorkspace');
    if (savedRole === 'superadmin') return 'admin-dashboard';
    if (savedRole === 'admin' || savedRole === 'creator') return 'creator-dashboard';
    const userSaved = localStorage.getItem('currentUser');
    if (userSaved) {
      const parsed = JSON.parse(userSaved);
      if (parsed.role === 'superadmin') return 'admin-dashboard';
      if (parsed.role === 'admin' || parsed.role === 'creator') return 'creator-dashboard';
    }
    return 'home';
  });
  const [selectedProfile, setSelectedProfile] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const portal = params.get('portal');
    if (portal === 'admin' || portal === 'creator' || portal === 'superadmin') {
      const saved = localStorage.getItem('selectedProfile');
      if (saved) return JSON.parse(saved);
      const userSaved = localStorage.getItem('currentUser');
      if (userSaved) {
        const parsedUser = JSON.parse(userSaved);
        if (parsedUser.role === portal || parsedUser.role === 'superadmin' || (portal === 'creator' && parsedUser.role === 'admin')) {
          return { 
            name: parsedUser.username, 
            img: (parsedUser.role === 'superadmin' || parsedUser.role === 'admin') ? '/streamnest-images/profile-1.jpg' : '/streamnest-images/home.jpg',
            locked: false 
          };
        }
      }
      return null;
    }

    const saved = localStorage.getItem('selectedProfile');
    if (saved) return JSON.parse(saved);
    const userSaved = localStorage.getItem('currentUser');
    if (!userSaved) {
      return null;
    }
    const parsedUser = JSON.parse(userSaved);
    if (parsedUser.role === 'admin' || parsedUser.role === 'creator' || parsedUser.role === 'superadmin' || parsedUser.isGuest) {
      return { 
        name: parsedUser.username || 'Guest', 
        img: '/streamnest-images/profile-1.jpg',
        locked: false 
      };
    }
    return null;
  });

  // API Configuration
  const API_BASE_URL = 'http://localhost:5000/api';

  // Dashboards & Subscriptions State
  const [userRole, setUserRoleState] = useState(() => {
    const savedRole = localStorage.getItem('activeWorkspace');
    if (savedRole) return savedRole;
    const userSaved = localStorage.getItem('currentUser');
    if (userSaved) {
      const parsed = JSON.parse(userSaved);
      if (parsed.role === 'admin' || parsed.role === 'creator' || parsed.role === 'superadmin') {
        return parsed.role;
      }
    }
    return 'viewer';
  });
  const [subscription, setSubscription] = useState('Free Plan');
  const [hostedMovies, setHostedMovies] = useState([]);

  const setUserRole = (newRole) => {
    setUserRoleState(newRole);
    localStorage.setItem('activeWorkspace', newRole);
  };

  // Real-time synchronization of user permissions and status with database
  useEffect(() => {
    if (currentUser && !currentUser.isGuest && currentUser.username) {
      fetch(`${API_BASE_URL}/user`, {
        headers: { 'x-username': currentUser.username }
      })
      .then(res => res.ok ? res.json() : null)
      .then(freshUser => {
        if (freshUser && freshUser.username === currentUser.username) {
          if (freshUser.canUpload !== currentUser.canUpload || freshUser.role !== currentUser.role) {
            const updated = { ...currentUser, ...freshUser };
            setCurrentUser(updated);
            localStorage.setItem('currentUser', JSON.stringify(updated));
          }
        }
      })
      .catch(e => console.error("Could not sync user profile:", e));
    }
  }, [currentUser?.username, currentSection]);

  const handleUploadVideo = async (newVideo) => {
    if (!currentUser) return;
    try {
      const videoWithCreator = { ...newVideo, creator: currentUser.username };
      const res = await fetch(`${API_BASE_URL}/movies`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'x-username': currentUser.username
        },
        body: JSON.stringify(videoWithCreator)
      });
      if (res.ok) {
        const savedMovie = await res.json();
        setHostedMovies(prev => [savedMovie, ...prev]);
        toast.success(`"${newVideo.title}" saved to database successfully!`, { icon: '🎬' });
      } else {
        const err = await res.json().catch(() => ({}));
        toast.error(err.error || "Failed to upload video to database");
      }
    } catch (error) {
      console.error("Error uploading video:", error);
      toast.error("Network error uploading video");
    }
  };

  const handleApproveVideo = async (id) => {
    try {
      const res = await fetch(`${API_BASE_URL}/movies/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'approved' })
      });
      if (res.ok) {
        setHostedMovies(prev => prev.map(m => m.id === id ? { ...m, status: 'approved' } : m));
      }
    } catch (error) {
      console.error("Error approving video:", error);
    }
  };

  const handleRejectVideo = async (id) => {
    try {
      const res = await fetch(`${API_BASE_URL}/movies/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'rejected' })
      });
      if (res.ok) {
        setHostedMovies(prev => prev.map(m => m.id === id ? { ...m, status: 'rejected' } : m));
      }
    } catch (error) {
      console.error("Error rejecting video:", error);
    }
  };

  const handleDeleteVideo = async (id) => {
    try {
      const res = await fetch(`${API_BASE_URL}/movies/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        setHostedMovies(prev => prev.filter(m => m.id !== id));
      }
    } catch (error) {
      console.error("Error deleting video:", error);
    }
  };

  const handleUpgradeSubscription = async (planName) => {
    if (!currentUser) return;
    try {
      const res = await fetch(`${API_BASE_URL}/user/subscription`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'x-username': currentUser.username
        },
        body: JSON.stringify({ subscription: planName })
      });
      if (res.ok) {
        setSubscription(planName);
        toast.success(`Upgraded to ${planName}!`);
      }
    } catch (error) {
      console.error("Error updating subscription:", error);
    }
  };

  // User data state
  const [userData, setUserData] = useState({
    watchHistory: [],
    favorites: [],
    reviews: [],
    preferences: {
      genres: ['Action', 'Comedy', 'Drama'],
      actors: ['Ryan Reynolds', 'Emma Stone', 'Robert Downey Jr.']
    },
    notifications: [],
    kidsMode: false,
    preferredLanguages: ['English', 'Hindi']
  });

  const kidsMode = userData?.kidsMode || false;

  const isKidsSafe = (movie) => {
    if (!movie) return false;
    if (movie.adult) return false;
    if (movie.genre_ids && (movie.genre_ids.includes(27) || movie.genre_ids.includes(53))) {
      return false;
    }
    if (movie.custom_badge) {
      const badge = movie.custom_badge.toUpperCase();
      if (badge.includes("16+") || badge.includes("18+") || badge.includes("A") || badge.includes("R") || badge.includes("MA")) {
        return false;
      }
    }
    const matureKeywords = ['murder', 'killing', 'blood', 'sex', 'horror', 'terrorist', 'heist'];
    const title = (movie.title || movie.name || '').toLowerCase();
    const overview = (movie.overview || '').toLowerCase();
    if (matureKeywords.some(kw => title.includes(kw) || overview.includes(kw))) {
      return false;
    }
    return true;
  };

  const filteredMovies = React.useMemo(() => {
    if (!kidsMode) return movies;
    const filterList = (list) => (list || []).filter(isKidsSafe);
    return {
      trending: filterList(movies.trending),
      popular: filterList(movies.popular),
      topRated: filterList(movies.topRated),
      action: filterList(movies.action),
      comedy: filterList(movies.comedy),
      horror: [],
      romance: filterList(movies.romance),
      documentary: filterList(movies.documentary),
      asian: filterList(movies.asian),
      aiRecommended: filterList(movies.aiRecommended),
      continueWatching: filterList(movies.continueWatching),
      comfortMovies: filterList(movies.comfortMovies),
      weekendBinge: filterList(movies.weekendBinge),
      hiddenGems: filterList(movies.hiddenGems)
    };
  }, [movies, kidsMode]);

  const filteredAnimeMovies = React.useMemo(() => {
    if (!kidsMode) return animeMovies;
    return animeMovies.filter(isKidsSafe);
  }, [kidsMode]);

  const currentFeaturedMovie = React.useMemo(() => {
    if (!kidsMode) return featuredMovie;
    const spyXFamily = animeMovies.find(m => m.id === 90005);
    return spyXFamily || featuredMovie;
  }, [featuredMovie, kidsMode]);

  // Unique flat list of movies for "My List" rendering
  const favoriteMovies = React.useMemo(() => {
    const allMoviesCombined = [
      ...movies.trending,
      ...movies.popular,
      ...movies.topRated,
      ...movies.action,
      ...movies.comedy,
      ...movies.horror,
      ...movies.romance,
      ...movies.documentary,
      ...animeMovies,
      ...hostedMovies
    ];
    const uniqueMovies = Array.from(new Map(allMoviesCombined.map(m => [m.id, m])).values());
    return uniqueMovies.filter(m => userData.favorites?.includes(m.id));
  }, [movies, hostedMovies, userData.favorites]);

  // Toggle theme
  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  // Fetch movies from TMDB API
  const fetchMovies = async (endpoint, retryCount = 0) => {
    try {
      const joiner = endpoint.includes('?') ? '&' : '?';
      const response = await fetch(`${TMDB_BASE_URL}${endpoint}${joiner}api_key=${TMDB_API_KEY}&language=en-US&page=1`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      if (!data.results || data.results.length === 0) {
        throw new Error("Empty or invalid results from TMDB API");
      }
      return data.results;
    } catch (error) {
      console.error('Error fetching movies:', error);
      if (retryCount < 2) {
        return await fetchMoviesWithFallback(endpoint);
      }
      return getMockMovies(endpoint);
    }
  };

  const fetchMoviesWithFallback = async (endpoint) => {
    const fallbackKey = '3cb41ecea3bf606c56552db3d17adefd';
    try {
      const joiner = endpoint.includes('?') ? '&' : '?';
      const response = await fetch(`${TMDB_BASE_URL}${endpoint}${joiner}api_key=${fallbackKey}&language=en-US&page=1`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      if (!data.results || data.results.length === 0) {
        throw new Error("Empty or invalid results from fallback TMDB API");
      }
      return data.results;
    } catch (error) {
      console.error('Error fetching movies with fallback:', error);
      return getMockMovies(endpoint);
    }
  };

  // Enhanced mock data with additional properties
  const getMockMovies = (endpoint) => {
    const mockMovies = [
      {
        id: 1,
        title: "Stranger Things",
        name: "Stranger Things",
        overview: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments.",
        poster_path: "/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
        backdrop_path: "/56v2KjBlU4XaOv9rVYEQypROD7P.jpg",
        vote_average: 8.7,
        release_date: "2016-07-15",
        first_air_date: "2016-07-15",
        genre_ids: [18, 10765, 9648],
        popularity: 95.8,
        trending_score: 98,
        watch_progress: 65,
        runtime: 51,
        seasons: 4
      },
      {
        id: 2,
        title: "The Witcher",
        name: "The Witcher",
        overview: "Geralt of Rivia, a solitary monster hunter, struggles to find his place in a world.",
        poster_path: "/7vjaCdMw15FEbXyLQTVa04URsPm.jpg",
        backdrop_path: "/1qpUk27LVI9UoTS7S0EixUBj5aR.jpg",
        vote_average: 8.2,
        release_date: "2019-12-20",
        first_air_date: "2019-12-20",
        genre_ids: [10759, 18, 10765],
        popularity: 87.3,
        trending_score: 92,
        watch_progress: 0,
        runtime: 60,
        seasons: 3
      },
      {
        id: 3,
        title: "Wednesday",
        name: "Wednesday",
        overview: "Smart, sarcastic and a little dead inside, Wednesday Addams investigates murders.",
        poster_path: "/9PFonBhy4cQy7Jz20NpMygczOkv.jpg",
        backdrop_path: "/iHSwvRVsRyxpX7FE7GbviaDvgGZ.jpg",
        vote_average: 8.5,
        release_date: "2022-11-23",
        first_air_date: "2022-11-23",
        genre_ids: [35, 80, 10765],
        popularity: 91.2,
        trending_score: 96,
        watch_progress: 32,
        runtime: 45,
        seasons: 1
      },
      {
        id: 4,
        title: "Money Heist",
        name: "Money Heist",
        overview: "An unusual group of robbers attempt to carry out the most perfect robbery.",
        poster_path: "/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg",
        backdrop_path: "/mYM8x2Atv4MaLulaV0KVJWI1Djv.jpg",
        vote_average: 8.3,
        release_date: "2017-05-02",
        first_air_date: "2017-05-02",
        genre_ids: [80, 18],
        popularity: 83.7,
        trending_score: 89,
        watch_progress: 78,
        runtime: 70,
        seasons: 5
      },
      {
        id: 5,
        title: "Squid Game",
        name: "Squid Game",
        overview: "Hundreds of cash-strapped players accept a strange invitation to compete in children's games.",
        poster_path: "/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg",
        backdrop_path: "/q8eejQcg1bAqImEV8jh8RtBD4uH.jpg",
        vote_average: 7.8,
        release_date: "2021-09-17",
        first_air_date: "2021-09-17",
        genre_ids: [18, 53, 10759],
        popularity: 99.1,
        trending_score: 100,
        watch_progress: 45,
        runtime: 56,
        seasons: 2
      },
      {
        id: 6,
        title: "Avatar: The Way of Water",
        overview: "Jake Sully lives with his newfamily formed on the planet of Pandora.",
        poster_path: "/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
        backdrop_path: "/s16H6tpK2utvwDtzZ8Qy4qm5Emw.jpg",
        vote_average: 7.6,
        release_date: "2022-12-14",
        genre_ids: [878, 12, 28],
        popularity: 88.9,
        trending_score: 94,
        watch_progress: 0,
        runtime: 192
      }
    ];
    return mockMovies;
  };

  // Generate AI recommendations based on user preferences
  const generateAIRecommendations = (allMovies) => {
    const { preferences, watchHistory } = userData;
    // Simple AI logic based on genres and viewing history
    return allMovies.filter(movie => {
      const hasPreferredGenre = preferences.genres.some(genre => 
        movie.genre_ids?.includes(getGenreId(genre))
      );
      const notInHistory = !watchHistory.includes(movie.id);
      return hasPreferredGenre && notInHistory && movie.vote_average > 7.5;
    }).slice(0, 10);
  };

  const getGenreId = (genreName) => {
    const genreMap = {
      'Action': 28, 'Comedy': 35, 'Drama': 18, 'Horror': 27,
      'Romance': 10749, 'Sci-Fi': 878, 'Thriller': 53
    };
    return genreMap[genreName] || 18;
  };

  // Search movies
  const searchMovies = async (query) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }
    
    try {
      const response = await fetch(
        `${TMDB_BASE_URL}/search/multi?api_key=${TMDB_API_KEY}&language=en-US&query=${encodeURIComponent(query)}&page=1`
      );
      const data = await response.json();
      setSearchResults(data.results || []);
    } catch (error) {
      console.error('Error searching movies:', error);
      setSearchResults([]);
    }
  };

  // Get movie details with trailer
  const getMovieDetails = async (id, mediaType = 'movie') => {
    try {
      const response = await fetch(
        `${TMDB_BASE_URL}/${mediaType}/${id}?api_key=${TMDB_API_KEY}&append_to_response=videos,credits,reviews`
      );
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching movie details:', error);
      return null;
    }
  };

  // Load all movie data
  useEffect(() => {
    if (!currentUser) return;

    const loadMovies = async () => {
      setLoading(true);
      
      const [
        trendingData,
        popularData,
        topRatedData,
        actionData,
        comedyData,
        horrorData,
        romanceData,
        documentaryData,
        asianData
      ] = await Promise.all([
        fetchMovies('/trending/all/week'),
        fetchMovies('/movie/popular'),
        fetchMovies('/movie/top_rated'),
        fetchMovies('/discover/movie?with_genres=28'),
        fetchMovies('/discover/movie?with_genres=35'),
        fetchMovies('/discover/movie?with_genres=27'),
        fetchMovies('/discover/movie?with_genres=10749'),
        fetchMovies('/discover/movie?with_genres=99'),
        fetchMovies('/discover/movie?with_original_language=ko|ja|zh')
      ]);

      // Load backend data (hostedMovies and userData)
      try {
        const resMovies = await fetch(`${API_BASE_URL}/movies`);
        if (resMovies.ok) {
          const moviesData = await resMovies.json();
          setHostedMovies(moviesData);
        }

        if (currentUser.isGuest) {
          setUserData({
            watchHistory: [],
            favorites: [],
            reviews: [],
            preferences: { genres: [], actors: [] },
            notifications: [],
            kidsMode: false,
            preferredLanguages: ['English', 'Hindi']
          });
          setUserRoleState('viewer');
          setSubscription('Free Plan');
          setCurrentSection('home');
        } else {
          const resUser = await fetch(`${API_BASE_URL}/user`, {
            headers: { 'x-username': currentUser.username }
          });
          if (resUser.ok) {
            const uData = await resUser.json();
            setUserData({
              watchHistory: uData.watchHistory || [],
              favorites: uData.favorites || [],
              reviews: uData.reviews || [],
              preferences: uData.preferences || { genres: [], actors: [] },
              notifications: uData.notifications || [],
              kidsMode: uData.kidsMode || false,
              preferredLanguages: uData.preferredLanguages || ['English', 'Hindi']
            });
            
            // Sync role to localStorage/state if it changed (due to self-healing)
            if (currentUser.role !== uData.role) {
              const updatedUser = { ...currentUser, role: uData.role };
              localStorage.setItem('currentUser', JSON.stringify(updatedUser));
              setCurrentUser(updatedUser);
            }

            const activeWorkspace = localStorage.getItem('activeWorkspace') || uData.role || 'viewer';
            setUserRoleState(activeWorkspace);
            setSubscription(uData.subscription || 'Free Plan');

            // Redirect to appropriate dashboard based on active workspace
            if (activeWorkspace === 'admin') {
              setCurrentSection('admin-dashboard');
            } else if (activeWorkspace === 'creator') {
              setCurrentSection('creator-dashboard');
            } else {
              setCurrentSection('home');
            }
          }
        }
      } catch (error) {
        console.error("Failed to load backend data, using local fallbacks:", error);
      }

      // Generate smart categories
      const allMovies = [...trendingData, ...popularData, ...topRatedData];
      const aiRecommended = generateAIRecommendations(allMovies);
      const continueWatching = allMovies.filter(movie => movie.watch_progress > 0);
      const comfortMovies = allMovies.filter(movie => 
        movie.genre_ids?.includes(35) || movie.genre_ids?.includes(10749)
      ).slice(0, 10);
      const weekendBinge = allMovies.filter(movie => 
        movie.seasons && movie.seasons > 1
      ).slice(0, 10);
      const hiddenGems = allMovies.filter(movie => 
        movie.vote_average > 8.0 && movie.popularity < 50
      ).slice(0, 10);

      setMovies({
        trending: trendingData,
        popular: popularData,
        topRated: topRatedData,
        action: actionData,
        comedy: comedyData,
        horror: horrorData,
        romance: romanceData,
        documentary: documentaryData,
        asian: asianData,
        aiRecommended,
        continueWatching,
        comfortMovies,
        weekendBinge,
        hiddenGems
      });

      setFeaturedMovie(maidaanData);

      setLoading(false);
    };

    loadMovies();
  }, [currentUser]); // Run when currentUser is authenticated

  // Apply theme to document
  useEffect(() => {
    document.documentElement.className = theme;
  }, [theme]);

  // Clear session if portal query is present on load and role mismatch occurs
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const portal = params.get('portal');
    if (portal === 'admin' || portal === 'creator') {
      const saved = localStorage.getItem('currentUser');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.isGuest || parsed.role !== portal) {
          localStorage.removeItem('currentUser');
          localStorage.removeItem('selectedProfile');
          setCurrentUser(null);
          setSelectedProfile(null);
        }
      } else {
        setCurrentUser(null);
        setSelectedProfile(null);
      }
    }
  }, []);

  const handleMovieSelect = async (movie) => {
    const movieDetails = await getMovieDetails(movie.id, movie.media_type || 'movie');
    setSelectedMovie(movieDetails);
    setShowModal(true);

    if (!currentUser) return;

    // Save to watch history in backend
    try {
      const res = await fetch(`${API_BASE_URL}/user/watch-history`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'x-username': currentUser.username
        },
        body: JSON.stringify({
          movie: {
            id: movie.id,
            title: movie.title || movie.name,
            poster_path: movie.poster_path,
            backdrop_path: movie.backdrop_path,
            overview: movie.overview,
            media_type: movie.media_type || 'movie'
          }
        })
      });
      if (res.ok) {
        const updatedUser = await res.json();
        setUserData(prev => ({ ...prev, watchHistory: updatedUser.watchHistory }));
      }
    } catch (error) {
      console.error("Error saving watch history:", error);
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    searchMovies(query);
  };

  const toggleKidsMode = async (enabled) => {
    updateUserData({ kidsMode: enabled });
    if (enabled) {
      toast.success("Kids Mode Enabled! 👦👧", {
        icon: '🔒',
        style: {
          background: '#0e0e0a',
          color: '#fff',
          border: '1px solid rgba(255, 245, 21, 0.2)'
        }
      });
    } else {
      toast.success("Kids Mode Disabled!", {
        icon: '🔓'
      });
    }

    if (currentUser && !currentUser.isGuest) {
      try {
        await fetch(`${API_BASE_URL}/user/preferences`, {
          method: 'PUT',
          headers: { 
            'Content-Type': 'application/json',
            'x-username': currentUser.username
          },
          body: JSON.stringify({ kidsMode: enabled })
        });
      } catch (error) {
        console.error("Error saving kids mode to DB:", error);
      }
    }
  };

  const updateLanguages = async (langs) => {
    updateUserData({ preferredLanguages: langs });
    if (currentUser && !currentUser.isGuest) {
      try {
        await fetch(`${API_BASE_URL}/user/preferences`, {
          method: 'PUT',
          headers: { 
            'Content-Type': 'application/json',
            'x-username': currentUser.username
          },
          body: JSON.stringify({ preferredLanguages: langs })
        });
      } catch (error) {
        console.error("Error saving languages to DB:", error);
      }
    }
  };

  const updateUserData = async (updates) => {
    setUserData(prev => ({ ...prev, ...updates }));

    if (!currentUser) return;

    // Sync notification read states with backend if updated
    if (updates.notifications) {
      try {
        const newlyReadIds = updates.notifications
          .filter(n => n.read && !userData.notifications.find(pn => pn.id === n.id && pn.read))
          .map(n => n.id);

        for (const id of newlyReadIds) {
          await fetch(`${API_BASE_URL}/user/notifications/read`, {
            method: 'PUT',
            headers: { 
              'Content-Type': 'application/json',
              'x-username': currentUser.username
            },
            body: JSON.stringify({ notificationId: id })
          });
        }
      } catch (error) {
        console.error("Error syncing notification states with backend:", error);
      }
    }
  };

  const handleLoginSuccess = (userData) => {
    localStorage.setItem('currentUser', JSON.stringify(userData));
    setCurrentUser(userData);
    localStorage.setItem('activeWorkspace', userData.role || 'viewer');
    setUserRoleState(userData.role || 'viewer');

    if (userData.role === 'superadmin') {
      setCurrentSection('admin-dashboard');
    } else if (userData.role === 'admin' || userData.role === 'creator') {
      setCurrentSection('creator-dashboard');
    } else {
      setCurrentSection('home');
    }

    if (userData.role === 'admin' || userData.role === 'creator' || userData.role === 'superadmin' || userData.isGuest) {
      const portalProfile = { 
        name: userData.username || 'Guest', 
        img: (userData.role === 'superadmin' || userData.role === 'admin') ? '/streamnest-images/profile-1.jpg' : '/streamnest-images/home.jpg',
        locked: false 
      };
      localStorage.setItem('selectedProfile', JSON.stringify(portalProfile));
      setSelectedProfile(portalProfile);
    }
  };

  const handleProfileSelect = (profileName) => {
    const profileImages = {
      'Sanjit': '/streamnest-images/profile-1.jpg',
      'Home': '/streamnest-images/home.jpg',
      'Vicky': '/streamnest-images/vicky.jpg',
      'TV': '/streamnest-images/tv.jpg',
      'Children': '/streamnest-images/children.jpg'
    };
    const profileObj = {
      name: profileName,
      img: profileImages[profileName] || '/streamnest-images/home.jpg',
      locked: profileName === 'Sanjit'
    };
    localStorage.setItem('selectedProfile', JSON.stringify(profileObj));
    setSelectedProfile(profileObj);

    if (profileName === 'Children') {
      toggleKidsMode(true);
    } else {
      toggleKidsMode(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('selectedProfile');
    localStorage.removeItem('activeWorkspace');
    setCurrentUser(null);
    setSelectedProfile(null);
    setUserRoleState('viewer');
    setCurrentSection('home');
    setSubscription('Free Plan');
    setUserData({
      watchHistory: [],
      favorites: [],
      reviews: [],
      preferences: { genres: [], actors: [] },
      notifications: []
    });
  };

  if (!currentUser) {
    return <Auth onLoginSuccess={handleLoginSuccess} theme={theme} />;
  }

  if (!selectedProfile && currentUser.role !== 'admin' && currentUser.role !== 'creator' && currentUser.role !== 'superadmin' && !currentUser.isGuest) {
    return <ProfileSelection onSelect={handleProfileSelect} />;
  }

  if (loading) {
    return (
      <ThemeContext.Provider value={{ theme, toggleTheme }}>
        <LoadingSpinner />
      </ThemeContext.Provider>
    );
  }



  const themeValue = { theme, toggleTheme };
  const userValue = { 
    currentUser,
    setCurrentUser,
    userData, 
    updateUserData,
    toggleKidsMode,
    updateLanguages,
    userRole,
    setUserRole,
    subscription,
    setSubscription,
    hostedMovies,
    setHostedMovies,
    logout,
    selectedProfile,
    setSelectedProfile: handleProfileSelect
  };

  return (
    <ThemeContext.Provider value={themeValue}>
      <UserContext.Provider value={userValue}>
        <div className={`App min-h-screen transition-colors duration-300 ${
          theme === 'dark' 
            ? 'bg-dcplay-canvas text-white' 
            : 'bg-dcplay-canvas-light text-[#0a0a04]'
        }`}>
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: theme === 'dark' ? '#14130b' : '#ffffff',
                color: theme === 'dark' ? '#ffffff' : '#0a0a06',
                border: `1px solid ${theme === 'dark' ? 'rgba(255, 245, 21, 0.25)' : 'rgba(178, 171, 15, 0.35)'}`,
                borderRadius: '12px',
                backdropFilter: 'blur(10px)',
              },
              success: {
                iconTheme: {
                  primary: '#FFF515',
                  secondary: '#000000',
                },
              },
            }}
          />
          
          {currentSection === 'devices' ? (
            <DevicesPage onClose={() => setCurrentSection('home')} />
          ) : (
            <>
              <Navbar 
                onSearchClick={() => setShowSearch(true)}
                onNotificationClick={() => setShowNotifications(true)}
                onMenuClick={() => setShowSidebar(true)}
                currentSection={currentSection}
                setCurrentSection={setCurrentSection}
                onSoundtracksClick={() => setShowSoundtracks(true)}
                onActorsClick={() => setShowActors(true)}
              />
              
              {showSidebar && (
                <Sidebar 
                  onClose={() => setShowSidebar(false)}
                  currentSection={currentSection}
                  setCurrentSection={setCurrentSection}
                  onOpenMyList={() => setShowMyListModal(true)}
                  onOpenLanguages={() => setShowLangModal(true)}
                  onOpenHistory={() => setShowHistoryModal(true)}
                  onOpenTv={() => setShowTvModal(true)}
                  onOpenApp={() => setShowAppModal(true)}
                  onOpenHelp={() => setShowHelpModal(true)}
                />
              )}

              {currentSection === 'creator-dashboard' && (
                <CreatorDashboard 
                  hostedMovies={hostedMovies.filter(m => m.creator === currentUser?.username)}
                  onUploadVideo={handleUploadVideo}
                  onDeleteVideo={handleDeleteVideo}
                  subscription={subscription}
                  onUpgradeSubscription={handleUpgradeSubscription}
                  setCurrentSection={setCurrentSection}
                />
              )}

              {currentSection === 'admin-dashboard' && (
                <AdminDashboard 
                  hostedMovies={hostedMovies}
                  onApproveVideo={handleApproveVideo}
                  onRejectVideo={handleRejectVideo}
                  onDeleteVideo={handleDeleteVideo}
                  setCurrentSection={setCurrentSection}
                />
              )}

              {currentSection === 'home' && (
                <>
                  <div id="home-section">
                    <HeroSection 
                      movies={[currentFeaturedMovie, ...(filteredMovies?.trending?.slice(0, 5) || [])]} 
                      onPlayClick={handleMovieSelect}
                      imageBaseUrl={TMDB_BACKDROP_BASE_URL}
                      onDevicesClick={() => setCurrentSection('devices')}
                    />
                  </div>
                  <div className="relative z-10 pb-20 space-y-8">
                    {filteredMovies.continueWatching.length > 0 && (
                      <div id="continue-watching-section">
                        <ContinueWatching 
                          movies={filteredMovies.continueWatching}
                          onMovieClick={handleMovieSelect}
                          imageBaseUrl={TMDB_IMAGE_BASE_URL}
                        />
                      </div>
                    )}
                    <div id="ai-recommendations-section">
                      <AIRecommendations 
                        movies={filteredMovies.aiRecommended}
                        onMovieClick={handleMovieSelect}
                        imageBaseUrl={TMDB_IMAGE_BASE_URL}
                      />
                    </div>

                    {/* Anime Now in Hindi! Row */}
                    <div id="anime-hindi-section">
                      <ContentRow 
                        title="Anime Now in Hindi!"
                        movies={filteredAnimeMovies} 
                        onMovieClick={handleMovieSelect}
                        imageBaseUrl=""
                        onViewAll={(title, movies) => setViewAllCategory({ title, movies })}
                      />
                    </div>

                    <div id="trending-section">
                      <ContentRow 
                        title="Trending on DC PLAY" 
                        movies={filteredMovies.trending} 
                        onMovieClick={handleMovieSelect}
                        imageBaseUrl={TMDB_IMAGE_BASE_URL}
                        showTrendingMeter={true}
                        onViewAll={(title, movies) => setViewAllCategory({ title, movies })}
                      />
                    </div>
                    
                    {hostedMovies.filter(m => m.status === 'approved').length > 0 && (
                      <div id="creator-showcase-section">
                        <ContentRow 
                          title="Creator Spotlights" 
                          movies={kidsMode ? hostedMovies.filter(m => m.status === 'approved').filter(isKidsSafe) : hostedMovies.filter(m => m.status === 'approved')} 
                          onMovieClick={handleMovieSelect}
                          imageBaseUrl=""
                          isLandscape={true}
                          onViewAll={(title, movies) => setViewAllCategory({ title, movies })}
                        />
                      </div>
                    )}
                    <div id="smart-categories-section">
                      <SmartCategories 
                        categories={{
                          'Comfort Movies': filteredMovies.comfortMovies,
                          'Weekend Binge': filteredMovies.weekendBinge,
                          'Hidden Gems': filteredMovies.hiddenGems
                        }}
                        onMovieClick={handleMovieSelect}
                        imageBaseUrl={TMDB_IMAGE_BASE_URL}
                      />
                    </div>
                    <div id="movies-section">
                      <ContentRow 
                        title="Movies From Asia" 
                        movies={filteredMovies.asian} 
                        onMovieClick={handleMovieSelect}
                        imageBaseUrl={TMDB_IMAGE_BASE_URL}
                        onViewAll={(title, movies) => setViewAllCategory({ title, movies })}
                      />
                      <ContentRow 
                        title="Popular Right Now" 
                        movies={filteredMovies.popular} 
                        onMovieClick={handleMovieSelect}
                        imageBaseUrl={TMDB_IMAGE_BASE_URL}
                        onViewAll={(title, movies) => setViewAllCategory({ title, movies })}
                      />
                      <ContentRow 
                        title="Top Rated" 
                        movies={filteredMovies.topRated} 
                        onMovieClick={handleMovieSelect}
                        imageBaseUrl={TMDB_IMAGE_BASE_URL}
                        onViewAll={(title, movies) => setViewAllCategory({ title, movies })}
                      />
                      <ContentRow 
                        title="Action & Adventure" 
                        movies={filteredMovies.action} 
                        onMovieClick={handleMovieSelect}
                        imageBaseUrl={TMDB_IMAGE_BASE_URL}
                        onViewAll={(title, movies) => setViewAllCategory({ title, movies })}
                      />
                      <ContentRow 
                        title="Comedy Movies" 
                        movies={filteredMovies.comedy} 
                        onMovieClick={handleMovieSelect}
                        imageBaseUrl={TMDB_IMAGE_BASE_URL}
                        onViewAll={(title, movies) => setViewAllCategory({ title, movies })}
                      />
                    </div>
                  </div>
                </>
              )}

              {showModal && selectedMovie && (
                <MovieModal 
                  movie={selectedMovie} 
                  onClose={() => setShowModal(false)}
                  imageBaseUrl={TMDB_BACKDROP_BASE_URL}
                />
              )}

              {showSearch && (
                <SearchModal 
                  onClose={() => setShowSearch(false)}
                  onSearch={handleSearch}
                  searchResults={kidsMode ? searchResults.filter(isKidsSafe) : searchResults}
                  onMovieClick={handleMovieSelect}
                  imageBaseUrl={TMDB_IMAGE_BASE_URL}
                  query={searchQuery}
                />
              )}

              {showSoundtracks && (
                <SoundtracksSection 
                  onClose={() => setShowSoundtracks(false)}
                  movies={movies.trending}
                />
              )}

              {showActors && (
                <ActorSection 
                  onClose={() => setShowActors(false)}
                  onMovieClick={handleMovieSelect}
                  imageBaseUrl={TMDB_IMAGE_BASE_URL}
                />
              )}

              {showNotifications && (
                <NotificationCenter 
                  onClose={() => setShowNotifications(false)}
                  notifications={userData.notifications}
                  updateUserData={updateUserData}
                />
              )}

              {showMyListModal && (
                <MyListModal 
                  open={showMyListModal}
                  onClose={() => setShowMyListModal(false)}
                  favorites={favoriteMovies}
                  onMovieClick={handleMovieSelect}
                />
              )}

              {showLangModal && (
                <LanguagePreferencesModal 
                  open={showLangModal}
                  onClose={() => setShowLangModal(false)}
                  preferredLanguages={userData.preferredLanguages}
                  onSave={updateLanguages}
                />
              )}

              {showHistoryModal && (
                <WatchHistoryModal 
                  open={showHistoryModal}
                  onClose={() => setShowHistoryModal(false)}
                  watchHistory={userData.watchHistory}
                  onMovieClick={handleMovieSelect}
                  onClearAll={async () => {
                    updateUserData({ watchHistory: [] });
                    if (currentUser && !currentUser.isGuest) {
                      try {
                        await fetch(`${API_BASE_URL}/user/watch-history/clear`, {
                          method: 'DELETE',
                          headers: { 'x-username': currentUser.username }
                        });
                      } catch (e) {
                        console.error(e);
                      }
                    }
                  }}
                  onRemoveItem={async (id) => {
                    const newHistory = userData.watchHistory.filter(m => m.id !== id);
                    updateUserData({ watchHistory: newHistory });
                    if (currentUser && !currentUser.isGuest) {
                      try {
                        await fetch(`${API_BASE_URL}/user/watch-history/remove`, {
                          method: 'DELETE',
                          headers: { 
                            'Content-Type': 'application/json',
                            'x-username': currentUser.username
                          },
                          body: JSON.stringify({ movieId: id })
                        });
                      } catch (e) {
                        console.error(e);
                      }
                    }
                  }}
                />
              )}

              {showTvModal && (
                <ActivateTvModal 
                  open={showTvModal}
                  onClose={() => setShowTvModal(false)}
                />
              )}

              {showAppModal && (
                <DownloadAppModal 
                  open={showAppModal}
                  onClose={() => setShowAppModal(false)}
                />
              )}

              {showHelpModal && (
                <HelpCenterModal 
                  open={showHelpModal}
                  onClose={() => setShowHelpModal(false)}
                />
              )}

              {viewAllCategory && (
                <ViewAllModal 
                  category={viewAllCategory}
                  onClose={() => setViewAllCategory(null)}
                  onMovieClick={handleMovieSelect}
                  imageBaseUrl={TMDB_IMAGE_BASE_URL}
                />
              )}

              <Footer />
            </>
          )}
        </div>
      </UserContext.Provider>
    </ThemeContext.Provider>
  );
}

export default App;