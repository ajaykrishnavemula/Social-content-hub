// ============================================
// STORY COMPONENTS
// ============================================

const EmojiReactor = ({ reactions, onReact }) => {
    const emojis = ['❤️', '👏', '🔥', '😮'];
    
    return (
        <div className="flex items-center gap-4 mt-4 pt-4 border-t">
            <span className="text-sm text-gray-600 font-medium">React:</span>
            <div className="flex gap-3">
                {emojis.map(emoji => (
                    <button
                        key={emoji}
                        onClick={() => onReact(emoji)}
                        className="emoji-reaction flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-gray-100"
                    >
                        <span className="text-xl">{emoji}</span>
                        <span className="text-sm font-medium text-gray-700">
                            {reactions[emoji] || 0}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
};

const StoryCard = ({ story, onReact }) => {
    const [reactions, setReactions] = useState(story.reactions || {});
    
    const handleReaction = (emoji) => {
        setReactions(prev => ({
            ...prev,
            [emoji]: (prev[emoji] || 0) + 1
        }));
        if (onReact) onReact(story.id, emoji);
    };
    
    return (
        <Card className="fade-in">
            <div className="flex items-center justify-between mb-4">
                <span className={`badge badge-${story.genre}`}>
                    {story.genre}
                </span>
                <span className="text-sm text-gray-500">
                    {story.readTime} min read
                </span>
            </div>
            
            <h2 className="text-2xl font-bold text-gray-900 mb-3">{story.title}</h2>
            <p className="text-gray-700 mb-2 leading-relaxed">{story.content}</p>
            <p className="text-sm text-gray-500 mb-4">by {story.author}</p>
            
            <EmojiReactor reactions={reactions} onReact={handleReaction} />
        </Card>
    );
};

const StoryFilter = ({ genres, selectedGenre, onGenreChange }) => {
    return (
        <div className="flex flex-wrap gap-2 mb-6">
            <button
                onClick={() => onGenreChange('all')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    selectedGenre === 'all'
                        ? 'bg-primary-600 text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
            >
                All Stories
            </button>
            {genres.map(genre => (
                <button
                    key={genre}
                    onClick={() => onGenreChange(genre)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all capitalize ${
                        selectedGenre === genre
                            ? 'bg-primary-600 text-white'
                            : 'bg-white text-gray-700 hover:bg-gray-100'
                    }`}
                >
                    {genre}
                </button>
            ))}
        </div>
    );
};

// ============================================
// FRUIT SEARCH COMPONENT
// ============================================

const FruitSearch = () => {
    const [query, setQuery] = useState('');
    const debouncedQuery = useDebounce(query, 500);
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    
    useEffect(() => {
        if (!debouncedQuery) {
            setResults([]);
            return;
        }
        
        const searchFruits = async () => {
            try {
                setLoading(true);
                setError(null);
                
                // Mock API call - replace with actual API
                await new Promise(resolve => setTimeout(resolve, 500));
                
                const mockFruits = [
                    'Apple', 'Apricot', 'Banana', 'Blueberry', 'Cherry', 
                    'Grape', 'Kiwi', 'Lemon', 'Mango', 'Orange', 
                    'Peach', 'Pear', 'Pineapple', 'Strawberry', 'Watermelon'
                ];
                
                const filtered = mockFruits.filter(fruit =>
                    fruit.toLowerCase().includes(debouncedQuery.toLowerCase())
                );
                
                setResults(filtered);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        
        searchFruits();
    }, [debouncedQuery]);
    
    return (
        <Card>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">🍎 Fruit Search</h2>
            
            <SearchBar
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for fruits..."
            />
            
            {loading && (
                <div className="mt-4">
                    <LoadingSpinner />
                </div>
            )}
            
            {error && (
                <div className="mt-4">
                    <ErrorMessage message={error} />
                </div>
            )}
            
            {!loading && !error && results.length > 0 && (
                <div className="mt-4 space-y-2">
                    {results.map((fruit, index) => (
                        <div
                            key={index}
                            className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                        >
                            <span className="text-gray-800 font-medium">{fruit}</span>
                        </div>
                    ))}
                </div>
            )}
            
            {!loading && !error && query && results.length === 0 && (
                <div className="mt-4 text-center text-gray-500">
                    No fruits found matching "{query}"
                </div>
            )}
        </Card>
    );
};

// ============================================
// SHOPPING LIST COMPONENTS
// ============================================

const ShoppingItem = ({ item, onToggle, onDelete }) => {
    return (
        <div className={`flex items-center justify-between p-4 bg-gray-50 rounded-lg transition-all ${
            item.completed ? 'opacity-60' : ''
        }`}>
            <div className="flex items-center gap-3 flex-1">
                <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => onToggle(item.id)}
                    className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500"
                />
                <div className="flex-1">
                    <p className={`font-medium ${item.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}>
                        {item.name}
                    </p>
                    <p className="text-sm text-gray-500">
                        {item.category} • Qty: {item.quantity}
                    </p>
                </div>
            </div>
            <button
                onClick={() => onDelete(item.id)}
                className="text-red-600 hover:text-red-700 font-medium px-3 py-1 rounded hover:bg-red-50 transition-colors"
            >
                Delete
            </button>
        </div>
    );
};

const ShoppingList = () => {
    const [items, setItems] = useLocalStorage('shopping-list', mockShoppingItems);
    const [newItem, setNewItem] = useState({ name: '', category: 'Fruits', quantity: 1 });
    const [filter, setFilter] = useState('all');
    
    const handleAddItem = (e) => {
        e.preventDefault();
        if (!newItem.name.trim()) return;
        
        const item = {
            id: Date.now(),
            ...newItem,
            completed: false
        };
        
        setItems([...items, item]);
        setNewItem({ name: '', category: 'Fruits', quantity: 1 });
    };
    
    const handleToggle = (id) => {
        setItems(items.map(item =>
            item.id === id ? { ...item, completed: !item.completed } : item
        ));
    };
    
    const handleDelete = (id) => {
        setItems(items.filter(item => item.id !== id));
    };
    
    const filteredItems = useMemo(() => {
        switch (filter) {
            case 'active':
                return items.filter(item => !item.completed);
            case 'completed':
                return items.filter(item => item.completed);
            default:
                return items;
        }
    }, [items, filter]);
    
    const stats = useMemo(() => ({
        total: items.length,
        completed: items.filter(i => i.completed).length,
        active: items.filter(i => !i.completed).length
    }), [items]);
    
    return (
        <Card>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">🛒 Shopping List</h2>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <p className="text-2xl font-bold text-blue-600">{stats.total}</p>
                    <p className="text-sm text-gray-600">Total</p>
                </div>
                <div className="text-center p-3 bg-green-50 rounded-lg">
                    <p className="text-2xl font-bold text-green-600">{stats.completed}</p>
                    <p className="text-sm text-gray-600">Done</p>
                </div>
                <div className="text-center p-3 bg-orange-50 rounded-lg">
                    <p className="text-2xl font-bold text-orange-600">{stats.active}</p>
                    <p className="text-sm text-gray-600">Pending</p>
                </div>
            </div>
            
            {/* Add Item Form */}
            <form onSubmit={handleAddItem} className="mb-6 space-y-3">
                <input
                    type="text"
                    value={newItem.name}
                    onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                    placeholder="Item name..."
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                <div className="flex gap-3">
                    <select
                        value={newItem.category}
                        onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                        <option>Fruits</option>
                        <option>Vegetables</option>
                        <option>Dairy</option>
                        <option>Meat</option>
                        <option>Bakery</option>
                        <option>Other</option>
                    </select>
                    <input
                        type="number"
                        min="1"
                        value={newItem.quantity}
                        onChange={(e) => setNewItem({ ...newItem, quantity: parseInt(e.target.value) })}
                        className="w-20 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                    <Button type="submit">Add</Button>
                </div>
            </form>
            
            {/* Filter Buttons */}
            <div className="flex gap-2 mb-4">
                {['all', 'active', 'completed'].map(f => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-4 py-2 rounded-lg font-medium capitalize transition-all ${
                            filter === f
                                ? 'bg-primary-600 text-white'
                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                    >
                        {f}
                    </button>
                ))}
            </div>
            
            {/* Items List */}
            <div className="space-y-2">
                {filteredItems.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                        No items to display
                    </div>
                ) : (
                    filteredItems.map(item => (
                        <ShoppingItem
                            key={item.id}
                            item={item}
                            onToggle={handleToggle}
                            onDelete={handleDelete}
                        />
                    ))
                )}
            </div>
        </Card>
    );
};

// ============================================
// SUPERHERO FORM COMPONENT
// ============================================

const SuperheroForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        superpower: '',
        origin: '',
        alignment: 'hero',
        weakness: ''
    });
    
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);
    
    const validate = () => {
        const newErrors = {};
        
        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        } else if (formData.name.length < 3) {
            newErrors.name = 'Name must be at least 3 characters';
        }
        
        if (!formData.superpower.trim()) {
            newErrors.superpower = 'Superpower is required';
        }
        
        if (!formData.origin.trim()) {
            newErrors.origin = 'Origin story is required';
        } else if (formData.origin.length < 20) {
            newErrors.origin = 'Origin story must be at least 20 characters';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    
    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (validate()) {
            console.log('Superhero Application:', formData);
            setSubmitted(true);
            setTimeout(() => {
                setSubmitted(false);
                setFormData({
                    name: '',
                    superpower: '',
                    origin: '',
                    alignment: 'hero',
                    weakness: ''
                });
            }, 3000);
        }
    };
    
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };
    
    if (submitted) {
        return (
            <Card className="text-center">
                <div className="text-6xl mb-4">🦸</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Application Submitted!</h2>
                <p className="text-gray-600">
                    Welcome to the team, {formData.name}! Your application is being reviewed.
                </p>
            </Card>
        );
    }
    
    return (
        <Card>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">🦸 Superhero Application</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Superhero Name *
                    </label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                            errors.name
                                ? 'border-red-500 focus:ring-red-500'
                                : 'border-gray-300 focus:ring-primary-500'
                        }`}
                        placeholder="e.g., The Flash"
                    />
                    {errors.name && (
                        <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                    )}
                </div>
                
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Superpower *
                    </label>
                    <input
                        type="text"
                        name="superpower"
                        value={formData.superpower}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                            errors.superpower
                                ? 'border-red-500 focus:ring-red-500'
                                : 'border-gray-300 focus:ring-primary-500'
                        }`}
                        placeholder="e.g., Super Speed"
                    />
                    {errors.superpower && (
                        <p className="mt-1 text-sm text-red-600">{errors.superpower}</p>
                    )}
                </div>
                
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Alignment
                    </label>
                    <select
                        name="alignment"
                        value={formData.alignment}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                        <option value="hero">Hero</option>
                        <option value="antihero">Anti-Hero</option>
                        <option value="villain">Villain</option>
                    </select>
                </div>
                
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Origin Story *
                    </label>
                    <textarea
                        name="origin"
                        value={formData.origin}
                        onChange={handleChange}
                        rows="4"
                        className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                            errors.origin
                                ? 'border-red-500 focus:ring-red-500'
                                : 'border-gray-300 focus:ring-primary-500'
                        }`}
                        placeholder="Tell us your origin story..."
                    />
                    {errors.origin && (
                        <p className="mt-1 text-sm text-red-600">{errors.origin}</p>
                    )}
                </div>
                
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Weakness (Optional)
                    </label>
                    <input
                        type="text"
                        name="weakness"
                        value={formData.weakness}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="e.g., Kryptonite"
                    />
                </div>
                
                <Button type="submit" className="w-full">
                    Submit Application
                </Button>
            </form>
        </Card>
    );
};


