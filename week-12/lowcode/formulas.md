B5 startMin:  =HOUR(B1)*60+MINUTE(B1)
B6 nowMin:    =HOUR(B4)*60+MINUTE(B4)
B7 endMin:    =IF(ISNUMBER(B2),B5+B2,"")
B8 reasonCode:
=IF(NOT(ISNUMBER(B2)),"invalid_time",
 IF(OR(B2<>INT(B2),B2<=0,B7>1440),"invalid_time",
 IF(B5<=B6,"past_time",
 IF(B2>120,"too_long",
 IF(B3="yes","room_blocked",
 IF(COUNTIFS(Bookings!B:B,"<"&B7,Bookings!C:C,">"&B5)>0,"overlap","available"))))))
B9 isAvailable: =B8="available"
B10 message:
=IF(B8="available","Room A-101 is available "&TEXT(B1,"HH:MM")&" for "&B2&" min.",
 IF(B8="overlap","Overlaps an existing booking.",
 IF(B8="room_blocked","Room A-101 is blocked.",
 IF(B8="past_time","Choose a start time later than now.",
 IF(B8="too_long","A booking can last at most 120 minutes.",
 "Enter a duration from 1 to 120 minutes.")))))