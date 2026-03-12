export default function SaveStatus({saving}:{saving:boolean}){

return(

<div className="text-xs text-gray-500">

{saving ? "Saving..." : "All changes saved"}

</div>

)

}