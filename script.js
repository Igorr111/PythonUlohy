async function SpustiPython()
{
    document.querySelector(".ZobrazVystup").textContent="";

    try
    {
        const pyodide=await loadPyodide(
        {
            stdout:(text)=>
            {
                document.querySelector(".ZobrazVystup").textContent=text;
            }
        });
    
        const kod=document.querySelector(".TextovePolePrePythonKod").value;
        await pyodide.runPythonAsync(kod);
    
    }
    catch(error)
    {
        document.querySelector(".ZobrazVystup").textContent=error.message;
    }
}