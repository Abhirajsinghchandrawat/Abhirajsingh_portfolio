export function Footer() {
    return (
        <footer className="py-8 border-t border-border/40 bg-background/50 backdrop-blur-sm">
            <div className="container mx-auto px-6 text-center">
                <p className="text-sm text-muted-foreground">
                    Built by <span className="font-semibold text-foreground">Abhiraj</span> | &copy; {new Date().getFullYear()}
                </p>
            </div>
        </footer>
    );
}
