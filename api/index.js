const express = require("express");
const cors=require("cors")
const app = express();
const PORT = 3000;

app.use(express.json());
const items = [
  "Aarav Sharma","Aarav Verma","Aarav Gupta","Aarav Singh","Aarav Patel",
  "Aarav Reddy","Aarav Mehta","Aarav Joshi","Aarav Nair","Aarav Yadav",

  "Rohan Sharma","Rohan Verma","Rohan Gupta","Rohan Singh","Rohan Patel",
  "Rohan Reddy","Rohan Mehta","Rohan Joshi","Rohan Nair","Rohan Yadav",

  "Rahul Sharma","Rahul Verma","Rahul Gupta","Rahul Singh","Rahul Patel",
  "Rahul Reddy","Rahul Mehta","Rahul Joshi","Rahul Nair","Rahul Yadav",

  "Ananya Sharma","Ananya Verma","Ananya Gupta","Ananya Singh","Ananya Patel",
  "Ananya Reddy","Ananya Mehta","Ananya Joshi","Ananya Nair","Ananya Yadav",

  "Priya Sharma","Priya Verma","Priya Gupta","Priya Singh","Priya Patel",
  "Priya Reddy","Priya Mehta","Priya Joshi","Priya Nair","Priya Yadav",

  "John Smith","John Brown","John Johnson","John Williams","John Miller",
  "John Davis","John Wilson","John Moore","John Taylor","John Anderson",

  "Michael Smith","Michael Brown","Michael Johnson","Michael Williams","Michael Miller",
  "Michael Davis","Michael Wilson","Michael Moore","Michael Taylor","Michael Anderson",

  "David Smith","David Brown","David Johnson","David Williams","David Miller",
  "David Davis","David Wilson","David Moore","David Taylor","David Anderson",

  "Emily Smith","Emily Brown","Emily Johnson","Emily Williams","Emily Miller",
  "Emily Davis","Emily Wilson","Emily Moore","Emily Taylor","Emily Anderson",

  "Sophia Smith","Sophia Brown","Sophia Johnson","Sophia Williams","Sophia Miller",
  "Sophia Davis","Sophia Wilson","Sophia Moore","Sophia Taylor","Sophia Anderson",

  "Arjun Sharma","Arjun Verma","Arjun Gupta","Arjun Singh","Arjun Patel",
  "Arjun Reddy","Arjun Mehta","Arjun Joshi","Arjun Nair","Arjun Yadav",

  "Karan Sharma","Karan Verma","Karan Gupta","Karan Singh","Karan Patel",
  "Karan Reddy","Karan Mehta","Karan Joshi","Karan Nair","Karan Yadav",

  "Sneha Sharma","Sneha Verma","Sneha Gupta","Sneha Singh","Sneha Patel",
  "Sneha Reddy","Sneha Mehta","Sneha Joshi","Sneha Nair","Sneha Yadav",

  "Neha Sharma","Neha Verma","Neha Gupta","Neha Singh","Neha Patel",
  "Neha Reddy","Neha Mehta","Neha Joshi","Neha Nair","Neha Yadav",

  "Liam Smith","Liam Brown","Liam Johnson","Liam Williams","Liam Miller",
  "Liam Davis","Liam Wilson","Liam Moore","Liam Taylor","Liam Anderson",

  "Noah Smith","Noah Brown","Noah Johnson","Noah Williams","Noah Miller",
  "Noah Davis","Noah Wilson","Noah Moore","Noah Taylor","Noah Anderson",

  "Olivia Smith","Olivia Brown","Olivia Johnson","Olivia Williams","Olivia Miller",
  "Olivia Davis","Olivia Wilson","Olivia Moore","Olivia Taylor","Olivia Anderson",

  "Emma Smith","Emma Brown","Emma Johnson","Emma Williams","Emma Miller",
  "Emma Davis","Emma Wilson","Emma Moore","Emma Taylor","Emma Anderson",
  "Emma Smith","Emma Brown","Emma Johnson","Emma Williams","Emma Miller",
  "Emma Davis","Emma Wilson","Emma Moore","Emma Taylor","Emma Anderson"

];
app.use(cors({origin:"*"}))
app.get("/", (req, res) => {
    let { page = 1, limit = 5, q = "" } = req.query;

    page = parseInt(page);
    limit = parseInt(limit);
    if(q==""){
        res.json({total:0,items:[]});
    }
    // 🔍 Search filter
    const filteredItems = items.filter(item =>
        item.toLowerCase().includes(q.toLowerCase())
    );

    // 📄 Pagination logic
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    const paginatedItems = filteredItems.slice(startIndex, endIndex);

    res.json({
        items: paginatedItems,
        total: filteredItems.length,
        page,
        limit
    });
});
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});