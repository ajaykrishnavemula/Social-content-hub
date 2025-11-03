// ============================================
// MAIN APP COMPONENT
// ============================================

const App = () => {
    const [activeTab, setActiveTab] = useState('profiles');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedGenre, setSelectedGenre] = useState('all');
    const [loading, setLoading] = useState(false);
    
    // Simulate loading on tab change
    useEffect(() => {
        setLoading(true);
        const timer = setTimeout(() => setLoading(false), 500);
        return () => clearTimeout(timer);
    }, [activeTab]);
    
    // Filter profiles based on search
    const filteredProfiles = useMemo(() => {
        if (!searchQuery) return mockProfiles;
        return mockProfiles.filter(profile =>
            profile.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            profile.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            profile.bio.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [searchQuery]);
    
    // Filter stories based on genre
    const filteredStories = useMemo(() => {
        if (selectedGenre === 'all') return mockStories;
        return mockStories.filter(story => story.genre === selectedGenre);
    }, [selectedGenre]);
    
    // Get unique genres
    const genres = useMemo(() => {
        return [...new Set(mockStories.map(story => story.genre))];
    }, []);
    
    const tabs = [
        { id: 'profiles', label: '👤 Profiles', icon: '👤' },
        { id: 'stories', label: '📖 Stories', icon: '📖' },
        { id: 'search', label: '🔍 Search', icon: '🔍' },
        { id: 'shopping', label: '🛒 Shopping', icon: '🛒' },
        { id: 'superhero', label: '🦸 Superhero', icon: '🦸' }
    ];
    
    return (
        <div className="app-container">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <header className="mb-8 text-center">
                    <h1 className="text-5xl font-bold text-white mb-2">
                        Social Content Hub
                    </h1>
                    <p className="text-white text-opacity-90 text-lg">
                        A Modern React Application with Advanced Concepts
                    </p>
                </header>
                
                {/* Navigation Tabs */}
                <div className="bg-white rounded-lg shadow-lg p-2 mb-8">
                    <div className="flex flex-wrap gap-2">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`tab-button flex-1 min-w-[120px] px-4 py-3 rounded-lg font-medium transition-all ${
                                    activeTab === tab.id
                                        ? 'active bg-gradient-to-r from-primary-500 to-secondary-500 text-white'
                                        : 'text-gray-700 hover:bg-gray-100'
                                }`}
                            >
                                <span className="text-xl mr-2">{tab.icon}</span>
                                <span className="hidden sm:inline">{tab.label.split(' ')[1]}</span>
                            </button>
                        ))}
                    </div>
                </div>
                
                {/* Content Area */}
                <div className="content-area">
                    {loading ? (
                        <Card>
                            <LoadingSpinner />
                        </Card>
                    ) : (
                        <>
                            {/* Profiles Tab */}
                            {activeTab === 'profiles' && (
                                <div className="fade-in">
                                    <div className="mb-6">
                                        <SearchBar
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            placeholder="Search profiles by name, title, or bio..."
                                        />
                                    </div>
                                    
                                    {filteredProfiles.length === 0 ? (
                                        <Card>
                                            <div className="text-center py-8 text-gray-500">
                                                No profiles found matching "{searchQuery}"
                                            </div>
                                        </Card>
                                    ) : (
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                            {filteredProfiles.map(profile => (
                                                <ProfileCard key={profile.id} profile={profile} />
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}
                            
                            {/* Stories Tab */}
                            {activeTab === 'stories' && (
                                <div className="fade-in">
                                    <StoryFilter
                                        genres={genres}
                                        selectedGenre={selectedGenre}
                                        onGenreChange={setSelectedGenre}
                                    />
                                    
                                    {filteredStories.length === 0 ? (
                                        <Card>
                                            <div className="text-center py-8 text-gray-500">
                                                No stories found in this genre
                                            </div>
                                        </Card>
                                    ) : (
                                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                            {filteredStories.map(story => (
                                                <StoryCard key={story.id} story={story} />
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}
                            
                            {/* Search Tab */}
                            {activeTab === 'search' && (
                                <div className="fade-in">
                                    <FruitSearch />
                                </div>
                            )}
                            
                            {/* Shopping Tab */}
                            {activeTab === 'shopping' && (
                                <div className="fade-in">
                                    <ShoppingList />
                                </div>
                            )}
                            
                            {/* Superhero Tab */}
                            {activeTab === 'superhero' && (
                                <div className="fade-in max-w-2xl mx-auto">
                                    <SuperheroForm />
                                </div>
                            )}
                        </>
                    )}
                </div>
                
                {/* Footer */}
                <footer className="mt-12 text-center text-white text-opacity-80">
                    <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6">
                        <h3 className="text-xl font-bold mb-2">React Concepts Demonstrated</h3>
                        <div className="flex flex-wrap justify-center gap-3 mt-4">
                            {[
                                'Hooks (useState, useEffect, useMemo, useCallback)',
                                'Custom Hooks (useFetch, useDebounce, useLocalStorage)',
                                'Context API',
                                'Component Composition',
                                'Controlled Components',
                                'Form Validation',
                                'Conditional Rendering',
                                'List Rendering',
                                'Event Handling',
                                'Props & State Management'
                            ].map((concept, index) => (
                                <span
                                    key={index}
                                    className="px-3 py-1 bg-white bg-opacity-20 rounded-full text-sm"
                                >
                                    {concept}
                                </span>
                            ))}
                        </div>
                        <p className="mt-6 text-sm">
                            Built with React 18 • Styled with Tailwind CSS • No Build Tools Required
                        </p>
                        <p className="mt-2 text-xs">
                            💡 Open browser console to see React DevTools and debug information
                        </p>
                    </div>
                </footer>
            </div>
        </div>
    );
};

// ============================================
// RENDER APP
// ============================================

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

// Log initialization
console.log('🚀 Social Content Hub initialized!');
console.log('📦 React version:', React.version);
console.log('🎨 Tailwind CSS loaded');
console.log('✨ All components ready');


