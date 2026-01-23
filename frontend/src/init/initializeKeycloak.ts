import { KeycloakService} from "keycloak-angular"
import { environment } from "src/environments/environment"

export  function initializeKeycloak(keycloak: KeycloakService){

    return () => keycloak
    //recieve an object 
    .init({
        //two objects: config and init
        config: {
            url: environment.keycloak, 
            realm: "LUMIART", 
            clientId: "FRONTEND", 
        },
        initOptions: {
            checkLoginIframe: false, 
            checkLoginIframeInterval: 25, 
            onLoad: "login-required"
        },
        enableBearerInterceptor: true
    })
    .then(()=>{
        const keycloakInstance = keycloak.getKeycloakInstance()
       
        const handleTokenExpired = () => {
            keycloak.logout()
        }

        keycloakInstance.onTokenExpired = handleTokenExpired

    })
}