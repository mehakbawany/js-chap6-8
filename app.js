
document.write("<br><br>____________")

    var userName = prompt("write your name",
    "Mehak")
    document.write("<h1>welcome to our website Ms. " +  userName  + " </h1> ")


    document.write("____________")

var a =10

document.write("<br><br>Result:The value of a is :" + a
    +"<br>................")
    ++a
    document.write("<br>The value of ++a is :" + a
        +"<br> Now the value of a is :" + a
    )
    
    document.write("<br><br>The value of a++ is :" + a)
    a++
       document.write( "<br> Now the value of a is :" + a
    )
    --a
    document.write("<br><br>The value of --a is :" + a )
    
    document.write("<br> Now the value of a is :" + a
    )
    
    document.write("<br><br>The value of a-- is :" + a)
    a--    
    document.write("<br> Now the value of a is :" + a
    )

    document.write("<br><br>____________")
     
    var a=2, b=1
    var result = --a - --b + ++b + b--
    document.write( "<br><br>a is :" + a +
    "<br> b is:" + b 
    + "<br>RESULT:<br> --a (1) <br> --a - --b (1) <br> --a - --b + ++b(2) <br> --a - --b + ++b + b-- (3)")
    document.write( "<br> The result is:" + result)


    document.write("<br><br>____________")


    var num = prompt("Type a number","5")
    document.write("<br> <h1> Table of  " + num + ":</h1>")
    document.write( num + " x 1 = " +num * 1 + "<br>" +
    num + " x 2 = " +num * 2 + "<br>" +num + " x 3 = " +num * 3 + "<br>" +num + " x 4 = " +num * 4 + "<br>" +num + " x 5 = " +num * 5 + "<br>" +num + " x 6 = " +num * 6 + "<br>" +num + " x 7 = " +num * 7 + "<br>" +num + " x 8 = " + num * 8 + "<br>" +num + " x 9 = " +num * 9 + "<br>" +num + " x 10 = " +num * 10 )


    document.write("<br><br>____________<br><br>")

    var totalMarks = 100
    var sub1 = prompt("write your 1st favourite subject","maths")
    var obtainSub1 =Number( prompt(`write the obtained marks of ${sub1} ` ))
    
    var sub2 = prompt("write your 2nd favourite subject","science")
    var obtainSub2 =Number (prompt(`write the obtained marks of ${sub2} ` ))

    var sub3 = prompt("write your 3rd favourite subject","english")
    var obtainSub3 =Number (prompt(`write the obtained marks of ${sub3} ` ))


     var totalMarkssubs = totalMarks*3
     var totalObtainnum = obtainSub1 + obtainSub2 + obtainSub3
     var totalPercent = totalObtainnum / totalMarkssubs *100
     


    
    document.write("<table style: cellpadding='10', cellspacing='10' ><tr  style: cellpadding='10', cellspacing='10' > <tH>    Subject   </tH>   <tH>   Total marks    </tH><tH>    Obtained marks   </tH> <tH>    Percentage  </tH></tr><tr> <td>    "+sub1+"   </td>   <td>  "+ totalMarks +"  </td><td>    "+ obtainSub1 +"  </td> <td>    "+obtainSub1/totalMarks * 100 + "%</td>  </tr> <tr> <td>    "+sub2+"   </td>   <td>  "+ totalMarks +"  </td><td>    "+ obtainSub2 +"  </td> <td>    "+obtainSub2/totalMarks * 100 + "%</td>  </tr><tr> <td>    "+sub3+"   </td>   <td>  "+ totalMarks +"  </td><td>    "+ obtainSub3 +"  </td> <td>    "+obtainSub3/totalMarks * 100 + "%</td>  </tr><tr> <td>      </td>   <th>  "+ totalMarkssubs +"  </th><th>    "+ totalObtainnum +"  </th> <th>    "+ totalPercent+ "%</th>  </tr></table>")




    

