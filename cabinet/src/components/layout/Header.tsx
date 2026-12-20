import { Link } from 'react-router-dom'

export default function Header() {
    return (
        <header className="sticky top-0 z-50 w-full h-16 bg-white/90 backdrop-blur-md border-b border-gray-200">
            <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
                <Link to="/">Главная</Link>
            </div>
        </header>
    );
}
