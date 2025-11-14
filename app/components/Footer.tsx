export default function Footer(){
    return(
        <footer className="w-full h-28 bg-linear-to-b from-purple-500 to-purple-700 flex items-center justify-center z-60">
                <h2 className="font-medium text-purple-200 text-center">© {new Date().getFullYear()} GhostLab — Todos os direitos reservados.</h2>
        </footer>
    )
}