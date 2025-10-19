import { Projet } from "./Projet.model";

export interface Tache
{
         id : number ;
       tracker: string ;
        projet: Projet ;
        subject : string ;
        description : string ;
       dye_date : string ;
        statut : string ;
        start_date : string ;
        assigned : string ;

}