
import Card from './component/Card.jsx';

const App = () => {

 const jobOpenings = [
  {
    brandLogo: "https://www.google.com/favicon.ico",
    companyName: "Google",
    companyUrl: "https://www.google.com",
    datePosted: "2 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$68/hr",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://imgs.search.brave.com/KX9lQYmGMvZRZeOxgq3gz-84WBhU3PzszozkeMODMNo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNTUv/MjEwLzg5MC9zbWFs/bC9tZXRhLWxvZ28t/c3F1YXJlLXJvdW5k/ZWQtbWV0YS1sb2dv/LW1ldGEtbG9nby1m/cmVlLWRvd25sb2Fk/LWZyZWUtcG5nLnBu/Zw",
    companyName: "Meta",
    companyUrl: "https://about.meta.com",
    datePosted: "5 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$60/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://www.amazon.com/favicon.ico",
    companyName: "Amazon",
    companyUrl: "https://www.amazon.jobs",
    datePosted: "1 week ago",
    post: "Cloud Support Engineer",
    tag1: "Full Time",
    tag2: "Entry Level",
    pay: "$42/hr",
    location: "Chennai, India"
  },
  {
    brandLogo: "https://www.apple.com/favicon.ico",
    companyName: "Apple",
    companyUrl: "https://www.apple.com/careers",
    datePosted: "3 days ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$82/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://www.microsoft.com/favicon.ico",
    companyName: "Microsoft",
    companyUrl: "https://careers.microsoft.com",
    datePosted: "10 days ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$72/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://www.netflix.com/favicon.ico",
    companyName: "Netflix",
    companyUrl: "https://jobs.netflix.com",
    datePosted: "2 weeks ago",
    post: "Platform Engineer",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$95/hr",
    location: "Remote"
  },
  {
    brandLogo: "https://www.nvidia.com/favicon.ico",
    companyName: "NVIDIA",
    companyUrl: "https://www.nvidia.com/en-us/about-nvidia/careers",
    datePosted: "6 days ago",
    post: "AI/ML Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$90/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://www.adobe.com/favicon.ico",
    companyName: "Adobe",
    companyUrl: "https://careers.adobe.com",
    datePosted: "4 weeks ago",
    post: "React Developer",
    tag1: "Hybrid",
    tag2: "Mid Level",
    pay: "$58/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://www.salesforce.com/favicon.ico",
    companyName: "Salesforce",
    companyUrl: "https://careers.salesforce.com",
    datePosted: "3 weeks ago",
    post: "DevOps Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$80/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://www.uber.com/favicon.ico",
    companyName: "Uber",
    companyUrl: "https://www.uber.com/us/en/careers",
    datePosted: "8 days ago",
    post: "Full Stack Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$74/hr",
    location: "Bengaluru, India"
  }
];
console.log(jobOpenings);
  return (
    <div className = 'parent'>
     {jobOpenings.map(function(elem,idx){
      return <div key = {idx}>
               <Card
               company = {elem.companyName}
               post = {elem.post}
               datePosted = {elem.datePosted}
               tag1 = {elem.tag1}
               tag2 = {elem.tag2}
               pay = {elem.pay}
               location = {elem.location}
               brandLogo = {elem.brandLogo}
            />
            </div>
     })}
    </div>
  )
}

export default App