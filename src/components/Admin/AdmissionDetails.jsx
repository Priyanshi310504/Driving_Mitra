import axios from "axios";

function AdmissionDetails({admissionArray})
{
     async function updateStatus(courseId) {
        alert(courseId)

        const UpdateURL="http://localhost:4000/admin/updateCourse"

        try {
            const serverResponse= await axios.put(`${UpdateURL}?id=${courseId}`) 
            console.log(serverResponse);

            const serverStatus=serverResponse.data.updateStatus
            if(serverStatus.acknowledged== true)
            {
              alert(" admission status update")
            }
        }
        catch(err){
          console.log(err);
        }
     }

    return(
        <div 
          style={{
            backgroundImage: "url('/bg3.webp')", // 👈 public folder image
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundAttachment: "fixed",
            minHeight: "100vh",
            padding: "20px"
          }}
        >
          <div 
            style={{
              backgroundColor: "rgba(255,255,255,0.85)", // overlay clarity
              borderRadius: "12px",
              padding: "20px"
            }}
          >
              <table className="table table-success table-striped-columns" border="5"
                style={{
                  backgroundColor: "rgba(255,255,255,0.9)", // table clarity
                  borderRadius: "10px"
                }}
              >
                <thead>
                  <tr>
                    <th className="table-secondary">Full Name</th>
                    <th className="table-success">User E-mail</th>
                    <th className="table-danger">Date of Birth</th>
                    <th className="table-warning">Phone</th>
                    <th className="table-warning">Address</th>
                    <th className="table-warning">Status</th>
                    <th className="table-warning">Update Status</th>
                  </tr>
                </thead>
                <tbody>
                    {
                      admissionArray.map((admission)=>{
                          return(
                              <tr key={admission._id}>
                                <td>{admission.fullName} </td>
                                <td>{admission.userEmail} </td>
                                <td>{admission.dateOfBirth} </td>
                                <td>{admission.phone} </td>
                                <td>{admission.address} </td>
                                <td>{admission.admissionStatus} </td>
                                <td>
                                  <button type="submit" className="btn btn-primary w-10" 
                                    onClick={()=>{
                                      updateStatus(admission._id)
                                    }}>
                                    Confirm Status
                                  </button>
                                </td>
                              </tr>
                          )
                      })
                    }
                </tbody>
              </table>
          </div>
        </div>
    )
}
export default AdmissionDetails
