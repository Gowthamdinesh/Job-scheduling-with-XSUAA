using {ex.job as mydb} from '../db/schema';


@requires:'admin'
service Myjob{
    entity student as projection on mydb.Students;
    action setmessage(ID:String) returns String; 
    function getmessage(ID:String) returns String;
}