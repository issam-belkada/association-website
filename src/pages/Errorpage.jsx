import { useRouteError } from "react-router-dom";

function ErrorPage() {
    const error = useRouteError();
    
    return (
        <div>
            <h1>Oups !</h1>
            <p>Une erreur est survenue.</p>
            <p><i>{error.statusText || error.message}</i></p>
        </div>
    );
}

export default ErrorPage;