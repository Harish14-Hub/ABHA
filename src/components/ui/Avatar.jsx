export function Avatar({ src, alt, fallback }) {
    return (
        <div className="relative inline-flex items-center justify-center w-12 h-12 overflow-hidden bg-primary-100 rounded-full">
            {src ? (
                <img src={src} alt={alt} className="object-cover w-full h-full" />
            ) : (
                <span className="font-medium text-primary-700">{fallback}</span>
            )}
        </div>
    );
}
