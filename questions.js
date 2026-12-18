// The first option is correct. The quiz shuffles options before displaying them.
const practiceSets = [
    {
        title: 'Đề 01',
        description: 'Tình huống ở thư viện, xưởng thực hành và nơi làm việc.',
        passage: {
            title: 'Borrowing tools from the campus workshop',
            paragraphs: [
                'From 3 March, the campus workshop will lend basic hand tools to students. To borrow a tool, book it on the workshop website at least one day before you need it. You can collect your booking from Room B12 between noon and 5 p.m. on weekdays. Bring your student card when you collect the tools.',
                'Most items can be kept for two days. If you need an extra day, email the workshop before 4 p.m. on the day your tools are due. Staff will agree to the request if nobody else has booked the items. Tools must be returned to Room B12 so staff can check them in person. If something breaks while you are using it, tell the staff when you return it.'
            ]
        },
        sections: [
            [
                {
                    prompt: 'The computer lab ___ at 8 a.m. on weekdays.',
                    options: ['opens', 'open', 'opening', 'has opened'],
                    explanation: 'Lịch hoạt động hằng ngày dùng hiện tại đơn. Chủ ngữ số ít “the computer lab” đi với “opens”.'
                },
                {
                    prompt: 'When the lecturer arrived, the students ___ their notes.',
                    options: ['were comparing', 'are comparing', 'has compared', 'compare'],
                    explanation: 'Dùng quá khứ tiếp diễn cho hành động đang diễn ra khi một hành động khác xảy ra trong quá khứ.'
                },
                {
                    prompt: 'There isn’t ___ space on this desk for another monitor.',
                    options: ['much', 'many', 'few', 'several'],
                    explanation: '“Space” ở đây nghĩa là chỗ trống và là danh từ không đếm được. “Much” phù hợp trong câu phủ định.'
                },
                {
                    prompt: 'The new equipment ___ by a technician yesterday.',
                    options: ['was checked', 'checked', 'is checking', 'has checked'],
                    explanation: 'Thiết bị được kiểm tra nên dùng bị động. “Yesterday” đặt sự việc trong quá khứ, vì vậy dùng “was checked”.'
                },
                {
                    prompt: 'Please remind me ___ the form before Friday.',
                    options: ['to submit', 'submitting', 'submit', 'submitted'],
                    explanation: 'Cấu trúc “remind somebody to do something” nghĩa là nhắc ai làm việc gì.'
                },
                {
                    prompt: 'If the bus is late, we ___ a taxi to the interview.',
                    options: ['will take', 'would have taken', 'took', 'had taken'],
                    explanation: 'Dùng câu điều kiện loại 1 cho khả năng trong tương lai. Mệnh đề “if” dùng hiện tại đơn, mệnh đề chính dùng “will” và động từ nguyên mẫu.'
                },
                {
                    prompt: 'The woman ___ repaired our printer works on the second floor.',
                    options: ['who', 'which', 'where', 'whose'],
                    explanation: '“Who” thay cho người và làm chủ ngữ của mệnh đề quan hệ “who repaired our printer”.'
                },
                {
                    prompt: 'Nhi and Hoa ___ in the same department since June.',
                    options: ['have worked', 'work', 'are working', 'has worked'],
                    explanation: '“Since June” chỉ mốc bắt đầu của việc vẫn tiếp diễn. Chủ ngữ gồm hai người nên dùng “have worked”.'
                },
                {
                    prompt: 'The new route is ___ than the old one during rush hour.',
                    options: ['faster', 'fast', 'fastest', 'more fast'],
                    explanation: 'Có “than” nên dùng so sánh hơn. Tính từ ngắn “fast” thêm “-er” thành “faster”.'
                },
                {
                    prompt: 'You ___ wear safety glasses in the workshop. It’s a rule.',
                    options: ['must', 'might', 'would', 'must not'],
                    explanation: '“Must” thể hiện yêu cầu bắt buộc. Câu sau cho biết việc đeo kính an toàn là nội quy.'
                }
            ],
            [
                {
                    prompt: 'The final ___ for submitting your application is Friday at 5 p.m.',
                    options: ['deadline', 'receipt', 'forecast', 'route'],
                    explanation: '“Deadline” là hạn chót phải hoàn thành hoặc nộp một việc.'
                },
                {
                    prompt: 'Could I ___ your charger for ten minutes? I’ll give it right back.',
                    options: ['borrow', 'lend', 'replace', 'keep'],
                    explanation: '“Borrow” là mượn của người khác. “Lend” là cho người khác mượn.'
                },
                {
                    prompt: 'Our workshop has a limited number of seats, so please ___ online by Thursday to get a place.',
                    options: ['register', 'apologize', 'relax', 'compete'],
                    explanation: '“Register” nghĩa là đăng ký. “Register online” là đăng ký trực tuyến.'
                },
                {
                    prompt: 'The customer asked for a ___ when she returned the damaged headphones and got her money back.',
                    options: ['refund', 'repair', 'delivery', 'discount'],
                    explanation: '“Refund” là khoản tiền được hoàn lại sau khi trả hàng hoặc hủy giao dịch.'
                },
                {
                    prompt: 'The class was ___ until next Tuesday because the teacher was ill.',
                    options: ['postponed', 'attended', 'completed', 'held'],
                    explanation: '“Postpone” là dời một sự kiện sang thời điểm muộn hơn. “Until next Tuesday” cho biết thời điểm mới.'
                },
                {
                    prompt: 'Please let me know when you are ___ for a call. I can phone any afternoon this week.',
                    options: ['available', 'responsible', 'familiar', 'careful'],
                    explanation: '“Available” ở đây có nghĩa là có thời gian hoặc đang rảnh.'
                },
                {
                    prompt: 'We are ___ paper, so could you order another box for the printer?',
                    options: ['running out of', 'taking care of', 'getting used to', 'looking forward to'],
                    explanation: '“Run out of” nghĩa là dùng hết. “Are running out of” diễn tả giấy đang sắp hết.'
                },
                {
                    prompt: 'New employees get a short ___ on how to use the booking system.',
                    options: ['training session', 'travel allowance', 'refund policy', 'shipping label'],
                    explanation: '“Training session” là buổi tập huấn, phù hợp với hoạt động hướng dẫn nhân viên cách dùng hệ thống.'
                },
                {
                    prompt: 'Please join the ___ and wait for your turn to order breakfast.',
                    options: ['queue', 'receipt', 'counter', 'menu'],
                    explanation: '“Join the queue” nghĩa là xếp vào hàng để chờ đến lượt.'
                },
                {
                    prompt: 'The ___ on the wall lists which rooms we will use for each exam.',
                    options: ['notice', 'receipt', 'shelf', 'clock'],
                    explanation: '“Notice” là thông báo. Thông báo được dán lên tường và ghi các phòng thi.'
                }
            ],
            [
                {
                    prompt: 'What must students do before picking up a tool?',
                    options: ['Book it online at least one day in advance.', 'Pay a fee at the campus library.', 'Ask a lecturer to sign a form.', 'Email the workshop after 4 p.m.'],
                    explanation: 'Đoạn đầu yêu cầu đặt dụng cụ trên website của xưởng ít nhất một ngày trước khi cần dùng.'
                },
                {
                    prompt: 'What does the workshop check before agreeing to an extra day?',
                    options: ['Whether anyone else has booked the tool.', 'Whether the student can come after 5 p.m.', 'Whether the student originally booked two tools.', 'Whether the student needs it for a graded project.'],
                    explanation: 'Đoạn hai cho biết nhân viên sẽ đồng ý gia hạn nếu chưa có người khác đặt dụng cụ đó.'
                }
            ],
            [
                {
                    prompt: 'Choose the closest meaning: The bag is too heavy for Linh to carry.',
                    options: ['The bag is so heavy that Linh cannot carry it.', 'Linh can carry the bag because it is heavy.', 'The bag is light enough for Linh to carry.', 'Linh cannot carry the bag because it is too small.'],
                    explanation: '“Too heavy to carry” nghĩa là nặng đến mức không xách được, tương đương “so heavy that … cannot carry it”.'
                },
                {
                    prompt: 'Choose the closest meaning: I started learning English three years ago, and I still learn it.',
                    options: ['I have been learning English for three years.', 'I learned English for three years and then stopped.', 'I will learn English in three years.', 'I have been learning English since last year.'],
                    explanation: 'Hiện tại hoàn thành tiếp diễn diễn tả việc học bắt đầu trong quá khứ và vẫn tiếp tục. “For three years” nêu khoảng thời gian.'
                },
                {
                    prompt: 'Choose the closest meaning: They check the machines every Monday.',
                    options: ['The machines are checked every Monday.', 'The machines were only checked last Monday.', 'The machines will be checked next Monday for the first time.', 'They do not check the machines on Mondays.'],
                    explanation: 'Bị động hiện tại đơn dùng “are checked” với chủ ngữ số nhiều “the machines”. Tần suất “every Monday” được giữ nguyên.'
                },
                {
                    prompt: 'Choose the closest meaning: Although the café was busy, we got our drinks quickly.',
                    options: ['We got our drinks quickly despite how busy the café was.', 'We got our drinks quickly because few people were there.', 'The busy café made us wait a long time for our drinks.', 'We left the busy café without getting our drinks.'],
                    explanation: '“Despite how busy the café was” giữ ý nhượng bộ của câu gốc. Quán đông nhưng đồ uống vẫn được phục vụ nhanh.'
                },
                {
                    prompt: 'Choose the closest meaning: You do not need to print your ticket.',
                    options: ['You do not have to print your ticket.', 'You are not allowed to print your ticket.', 'You must print your ticket before arriving.', 'You have to ask someone else to print your ticket.'],
                    explanation: '“Do not have to” có nghĩa là không bắt buộc. “Are not allowed to” lại mang nghĩa không được phép.'
                },
                {
                    prompt: 'Choose the closest meaning: The blue notebook costs less than the green one.',
                    options: ['The green notebook is more expensive than the blue one.', 'The green notebook is cheaper than the blue one.', 'The two notebooks cost the same.', 'The blue notebook is the more expensive of the two.'],
                    explanation: 'Đổi đối tượng đứng trước khi so sánh thì cần đảo chiều. Sổ xanh dương rẻ hơn, nên sổ xanh lá đắt hơn.'
                },
                {
                    prompt: 'Choose the closest meaning: Remember to switch off the lights before you leave.',
                    options: ['Don’t forget to turn off the lights before leaving.', 'Don’t turn off the lights before you leave.', 'Don’t forget to turn on the lights before leaving.', 'Leave first and then turn off the lights.'],
                    explanation: '“Remember to” tương đương “don’t forget to”. “Switch off” và “turn off” đều nghĩa là tắt.'
                },
                {
                    prompt: 'Choose the closest meaning: Without a student card, you cannot enter the lab.',
                    options: ['Unless you have a student card, you cannot enter the lab.', 'You cannot enter the lab if you have a student card.', 'Students can enter the lab even without their cards.', 'You can get a student card by entering the lab.'],
                    explanation: '“Unless you have a student card” nghĩa là “if you do not have a student card”, tương đương “without a student card”.'
                },
                {
                    prompt: 'Choose the closest meaning: Lan said, “I am preparing for my presentation.”',
                    options: ['Lan said she was preparing for her presentation.', 'Lan said she had already given her presentation.', 'Lan said I was preparing for my presentation.', 'Lan asked someone to prepare the presentation for her.'],
                    explanation: 'Khi đổi sang lời kể gián tiếp, “I” và “my” đổi thành “she” và “her” theo người nói. “Am preparing” lùi thành “was preparing”.'
                },
                {
                    prompt: 'Choose the closest meaning: “Let’s take the bus to campus,” An said.',
                    options: ['An suggested taking the bus to campus.', 'An said he had missed the bus to campus.', 'An asked where the bus to campus stopped.', 'An advised against taking the bus to campus.'],
                    explanation: '“Let’s” dùng để đưa ra đề nghị. Có thể thuật lại bằng “suggested” và động từ đuôi “-ing”.'
                }
            ]
        ]
    },
    {
        title: 'Đề 02',
        description: 'Tình huống khi đi xe buýt, làm dự án và thực tập.',
        passage: {
            title: 'A temporary change to the campus shuttle',
            paragraphs: [
                'From Monday 6 April to Friday 17 April, repair work will close the road in front of the science building. During those two weeks, the campus shuttle will pick up science students outside the sports hall. All other stops will stay the same. The regular service will start at 7:10 a.m. and continue every 20 minutes, as usual.',
                'On Thursday 16 April, there will be one additional bus at 6:50 a.m. because a field trip leaves campus early. Anyone with a student card can use this extra bus, including students who are not going on the trip. The transport office will post a notice online if the new stop has to stay in use after 17 April.'
            ]
        },
        sections: [
            [
                {
                    prompt: 'Quiet, please. Someone ___ on the office door right now.',
                    options: ['is knocking', 'was knocking', 'will knock', 'knock'],
                    explanation: '“Right now” cho biết việc đang xảy ra ngay lúc nói. Dùng hiện tại tiếp diễn “is knocking”.'
                },
                {
                    prompt: 'The team finished the prototype ___ Monday morning.',
                    options: ['on', 'in', 'at', 'since'],
                    explanation: 'Dùng “on” với thứ trong tuần và với một buổi gắn với ngày cụ thể, như “on Monday morning”.'
                },
                {
                    prompt: 'Our instructor explained how ___ the 3D printer safely.',
                    options: ['to use', 'using', 'used', 'use'],
                    explanation: 'Cấu trúc “how + to + động từ nguyên mẫu” chỉ cách làm một việc.'
                },
                {
                    prompt: 'I didn’t hear the announcement because I ___ to music at the time.',
                    options: ['was listening', 'am listening', 'have listened', 'listen'],
                    explanation: '“Was listening” diễn tả việc đang nghe nhạc vào thời điểm thông báo được phát trong quá khứ.'
                },
                {
                    prompt: 'This is the room ___ we meet our project supervisor every week.',
                    options: ['where', 'who', 'whose', 'what'],
                    explanation: '“Where” thay cho địa điểm và nối “the room” với mệnh đề mô tả hoạt động diễn ra ở đó.'
                },
                {
                    prompt: 'My sister enjoys ___ short videos for her design class.',
                    options: ['making', 'make', 'to make', 'made'],
                    explanation: 'Sau “enjoy” dùng động từ đuôi “-ing”, vì vậy “making” là dạng phù hợp.'
                },
                {
                    prompt: 'We have ___ seats left, so we can invite two more guests.',
                    options: ['a few', 'a little', 'much', 'no'],
                    explanation: '“Seats” là danh từ đếm được số nhiều. “A few” nghĩa là còn một vài chỗ, phù hợp với việc mời thêm khách.'
                },
                {
                    prompt: 'Please tell me where ___ the finished parts.',
                    options: ['I should put', 'should I put', 'I should putting', 'do I should put'],
                    explanation: 'Câu hỏi gián tiếp dùng trật tự câu kể. Sau “where” là chủ ngữ “I”, rồi đến “should put”.'
                },
                {
                    prompt: 'The files ___ to all group members at 3:45 p.m. yesterday.',
                    options: ['were sent', 'was sent', 'have sent', 'are sending'],
                    explanation: 'Các tệp được gửi vào một thời điểm đã qua. Chủ ngữ số nhiều “the files” đi với bị động quá khứ “were sent”.'
                },
                {
                    prompt: 'Of the three libraries on campus, this one stays open the ___.',
                    options: ['latest', 'later', 'more late', 'late'],
                    explanation: 'So sánh trong nhóm ba thư viện và có sẵn “the”, nên dùng dạng so sánh nhất “latest”.'
                }
            ],
            [
                {
                    prompt: 'Before going to the interview, read the job ___ to find out what work you will do.',
                    options: ['description', 'application', 'interview', 'salary'],
                    explanation: '“Job description” là bản mô tả công việc, cho biết các nhiệm vụ của vị trí.'
                },
                {
                    prompt: 'I need to ___ an appointment with my tutor for next Wednesday.',
                    options: ['make', 'do', 'give', 'hold'],
                    explanation: '“Make an appointment” là cụm từ thông dụng có nghĩa là đặt lịch hẹn.'
                },
                {
                    prompt: 'Mai couldn’t find the building, so she asked a security guard for ___.',
                    options: ['directions', 'instructions on payment', 'permission to leave', 'a list of supplies'],
                    explanation: '“Ask for directions” nghĩa là hỏi đường, phù hợp khi Mai chưa tìm thấy tòa nhà.'
                },
                {
                    prompt: 'The shop won’t be open today because a technician is carrying out ___ on its safety system.',
                    options: ['maintenance', 'graduation', 'permission', 'attendance'],
                    explanation: '“Carry out maintenance” nghĩa là thực hiện bảo trì để hệ thống hoạt động đúng.'
                },
                {
                    prompt: 'Could you ___ the price of these two models before we decide which one to buy?',
                    options: ['compare', 'cancel', 'borrow', 'deliver'],
                    explanation: '“Compare” nghĩa là so sánh để nhận ra sự giống hoặc khác nhau, ở đây là so giá hai mẫu.'
                },
                {
                    prompt: 'The battery is nearly empty. How long does it take to ___ it?',
                    options: ['charge', 'measure', 'unplug', 'connect'],
                    explanation: '“Charge a battery” nghĩa là sạc pin. “Nearly empty” cho biết pin sắp hết.'
                },
                {
                    prompt: 'Linh got helpful ___ on her first report, so she knew what to improve.',
                    options: ['feedback', 'luggage', 'equipment', 'advertising'],
                    explanation: '“Feedback” là phản hồi hoặc góp ý về công việc đã làm, giúp Linh biết chỗ cần sửa.'
                },
                {
                    prompt: 'When the lift is ___, use the stairs until a technician fixes it.',
                    options: ['out of order', 'on time', 'in stock', 'up to date'],
                    explanation: '“Out of order” nghĩa là bị hỏng hoặc không hoạt động, thường dùng với máy móc và thang máy.'
                },
                {
                    prompt: 'There is no charge to enter the exhibition. ___ is free.',
                    options: ['Admission', 'Accommodation', 'Delivery', 'Shipping'],
                    explanation: '“Admission” là việc vào cửa hoặc phí vào cửa. “Admission is free” nghĩa là vào cửa miễn phí.'
                },
                {
                    prompt: 'The temporary password will ___ after 24 hours, so use it before then.',
                    options: ['expire', 'appear', 'improve', 'continue'],
                    explanation: '“Expire” nghĩa là hết hiệu lực. Mật khẩu tạm thời chỉ dùng được trước khi hết 24 giờ.'
                }
            ],
            [
                {
                    prompt: 'Why will the shuttle stop outside the sports hall?',
                    options: ['The road by the science building will be closed for repairs.', 'The sports hall is opening earlier than usual.', 'The shuttle will visit a new route every day.', 'The regular stop is too far from a field-trip site.'],
                    explanation: 'Đoạn đầu cho biết đường trước tòa nhà khoa học đóng để sửa chữa, nên điểm đón chuyển ra ngoài nhà thi đấu.'
                },
                {
                    prompt: 'Who can take the 6:50 a.m. shuttle on Thursday 16 April?',
                    options: ['Anyone with a student card.', 'Only students joining the field trip.', 'Only students from the science building.', 'Anyone who has reserved a seat online.'],
                    explanation: 'Đoạn hai nêu rõ bất kỳ ai có thẻ sinh viên đều có thể đi chuyến tăng cường, kể cả người không tham gia chuyến thực địa.'
                }
            ],
            [
                {
                    prompt: 'Choose the closest meaning: Nam is not old enough to rent a car.',
                    options: ['Nam is too young to rent a car.', 'Nam is too old to rent a car.', 'Nam is old enough to rent a car.', 'Nam is young, but he is allowed to rent a car.'],
                    explanation: '“Not old enough” nghĩa là chưa đủ tuổi. Có thể diễn đạt tương đương bằng “too young”.'
                },
                {
                    prompt: 'Choose the closest meaning: It took Vy half an hour to finish the report.',
                    options: ['Vy spent half an hour finishing the report.', 'Vy finished the report half an hour ago.', 'Vy waited half an hour before starting the report.', 'Vy needed another half an hour to finish the report.'],
                    explanation: '“It took someone + thời gian + to do” tương đương “someone spent + thời gian + doing”. Cả hai nêu thời lượng hoàn thành việc.'
                },
                {
                    prompt: 'Choose the closest meaning: Because of the rain, we moved the event indoors.',
                    options: ['We moved the event indoors because it was raining.', 'The rain stopped after we moved the event outdoors.', 'We kept the event outdoors even though it was raining.', 'We moved the event indoors before the rain started, for another reason.'],
                    explanation: '“Because of” đi với cụm danh từ “the rain”. “Because” đứng trước mệnh đề “it was raining” có cùng nghĩa.'
                },
                {
                    prompt: 'Choose the closest meaning: You should back up your files before updating the computer.',
                    options: ['It’s a good idea to copy your files somewhere safe before the update.', 'You can save your files after you finish the update.', 'You must delete all your files before updating the computer.', 'It’s a good idea to update the computer before copying your files.'],
                    explanation: '“Should” đưa ra lời khuyên. “Back up” nghĩa là tạo bản sao để dùng khi mất bản gốc, và việc này nên làm trước khi cập nhật.'
                },
                {
                    prompt: 'Choose the closest meaning: Phúc arrived before everyone else in the group.',
                    options: ['Phúc was the first person in the group to arrive.', 'Phúc was the last person in the group to arrive.', 'Phúc arrived after most of the group.', 'Phúc was the only person in the group who did not arrive.'],
                    explanation: 'Phúc đến trước tất cả những người còn lại, tức là người đến đầu tiên trong nhóm.'
                },
                {
                    prompt: 'Choose the closest meaning: We cancelled the meeting because two team members were sick.',
                    options: ['The meeting was cancelled because two team members were sick.', 'Two team members missed the meeting because they were sick.', 'The meeting took place even though two team members were sick.', 'The meeting was cancelled because only two people felt well.'],
                    explanation: 'Đổi sang bị động quá khứ “the meeting was cancelled” và giữ nguyên lý do hủy cuộc họp.'
                },
                {
                    prompt: 'Choose the closest meaning: I last saw Hà in August.',
                    options: ['I haven’t seen Hà since August.', 'I have seen Hà several times since August.', 'I met Hà for the first time after August.', 'I had never seen Hà before August.'],
                    explanation: 'Lần gặp gần nhất là vào tháng Tám, nghĩa là từ mốc đó đến nay chưa gặp lại. Dùng “haven’t seen … since August”.'
                },
                {
                    prompt: 'Choose the closest meaning: “Do you need any help?” Bình asked me.',
                    options: ['Bình asked me if I needed any help.', 'Bình said that he needed my help.', 'Bình told me to find someone who needed help.', 'Bình asked me why I needed help.'],
                    explanation: 'Câu hỏi có/không được thuật lại bằng “if”. “Do you need” đổi thành “I needed” theo ngôi và thì trong câu kể.'
                },
                {
                    prompt: 'Choose the closest meaning: Both elevators are closed for repairs.',
                    options: ['Neither elevator is in service because of repairs.', 'One elevator is still in service.', 'There are two elevators, but only one needs repairs.', 'You can use either elevator while the repairs continue.'],
                    explanation: 'Cả hai thang máy đều đóng để sửa, nghĩa là không thang nào đang hoạt động. Dùng “neither” với hai đối tượng.'
                },
                {
                    prompt: 'Choose the closest meaning: Take an umbrella, or you might get wet.',
                    options: ['If you don’t take an umbrella, you might get wet.', 'If you take an umbrella, you will definitely get wet.', 'You might get wet, so leave your umbrella at home.', 'You only need to take an umbrella if you are already wet.'],
                    explanation: '“Take an umbrella, or …” nêu hậu quả có thể xảy ra nếu không mang ô. “Might” giữ nguyên mức độ khả năng.'
                }
            ]
        ]
    },
    {
        title: "Đề 03",
        description: "Luyện tiếng Anh qua sinh hoạt hằng ngày, đổi sách và chợ hoa.",
        format: "cfl",
        passages: {
            2: {
                title: "A second life for old books",
                words: ["shelf", "bring", "exchange", "carefully", "popular", "repair", "slow"],
                paragraphs: [
                    "Last month, Mina started a book swap at her college. She put a wooden (1) ___ against the wall of the student café. It has three levels with room for about thirty books. Each person can (2) ___ up to three books from home to the café. The club asks for books that other students might enjoy, such as short stories or travel guides.",
                    "The café runs the swap every Friday afternoon. Students can (3) ___ their own books for ones on the shelf. A volunteer (4) ___ checks every book to make sure that no pages are missing. Old textbooks are welcome too, as long as another student can still use them for a class.",
                    "About fifty students came on the first Friday. Since then, the swap has become very (5) ___ with students in other buildings. Some of them have asked Mina to start a second swap closer to their classrooms. She is now looking for a volunteer to help run it."
                ]
            },
            3: {
                title: "A morning at the flower market",
                paragraphs: [
                    "My name is Nora, and on Saturdays I help my aunt at her flower stall. She sells flowers at an outdoor market near the river. During the week I have classes, so my aunt usually runs the stall on her own.",
                    "I arrive at six in the morning, an hour before the market opens. First, I fill the buckets with water and put the flowers in them. My aunt writes the prices on small cards. She puts the cards where customers can read them easily.",
                    "The market is usually busiest between eight and nine. Some people buy flowers as gifts. Others come to choose flowers for their homes. When people ask which flowers last the longest, my aunt knows exactly what to tell them. I am still learning, so I listen to her advice.",
                    "We close at noon. My aunt takes some unsold flowers home and gives the rest to a café across the road. The café puts them on its tables the next morning. We never leave flowers outside the stall after we close.",
                    "I sometimes feel tired at the end of the morning, but I enjoy meeting so many people. A woman who comes every week now knows my name. Last Saturday, she brought us two hot drinks when it was cold."
                ]
            }
        },
        sections: [
            [
                { prompt: "Huy ___ the train to work because parking near his office is difficult.",
                    options: ["usually takes", "takes usually", "usually take", "is usually take"],
                    explanation: "Trạng từ tần suất “usually” thường đứng trước động từ thường. Chủ ngữ “Huy” đi với “takes”." },
                { prompt: "We ___ two posters for the music club yesterday.",
                    options: ["made", "make", "are making", "have made"],
                    explanation: "“Yesterday” chỉ thời gian đã qua. Dùng quá khứ đơn “made”, dạng quá khứ của “make”." },
                { prompt: "There aren't ___ chairs in the hallway, so we'll have to stand.",
                    options: ["any", "much", "a little", "some of"],
                    explanation: "Dùng “any” với danh từ số nhiều trong câu phủ định để nói không có chiếc ghế nào." },
                { prompt: "“___ does the swimming lesson start?” “At four o'clock.”",
                    options: ["What time", "How many", "How old", "How far"],
                    explanation: "Câu trả lời nêu giờ bắt đầu. Dùng “What time” để hỏi mấy giờ." },
                { prompt: "My cousin wants ___ a bicycle for her birthday.",
                    options: ["to buy", "buy", "buying", "bought"],
                    explanation: "Sau “want” dùng “to” rồi đến động từ nguyên mẫu. “Wants to buy” nghĩa là muốn mua." },
                { prompt: "Please wait outside. The doctor ___ to another patient right now.",
                    options: ["is talking", "talks", "talked", "talk"],
                    explanation: "“Right now” nói về việc đang xảy ra. Với chủ ngữ số ít “the doctor”, dùng “is talking”." },
                { prompt: "These shoes are much ___ than the ones I wore yesterday.",
                    options: ["more comfortable", "most comfortable", "comfortably", "comfortablest"],
                    explanation: "“Than” báo hiệu so sánh hơn. Với tính từ dài “comfortable”, dùng “more comfortable”." },
                { prompt: "I went into the kitchen ___ a glass of water.",
                    options: ["to get", "got", "get", "to getting"],
                    explanation: "Dùng “to get” để chỉ mục đích đi vào bếp là lấy một cốc nước." },
                { prompt: "I don't know the answer. ___ you help me, please?",
                    options: ["Could", "Did", "Are", "Were"],
                    explanation: "Mẫu “Could you …, please?” là cách lịch sự để nhờ người khác giúp đỡ." },
                { prompt: "This is the ___ room in the house. All the others are colder.",
                    options: ["warmest", "warmer", "more warm", "warmly"],
                    explanation: "Câu so sánh một phòng với tất cả các phòng còn lại. So sánh nhất của “warm” là “warmest”." }
            ],
            [
                { prompt: "The corner shop doesn't take cards, so you'll need to pay in ___.",
                    options: ["cash", "person", "instalments", "advance"],
                    explanation: "“Pay in cash” nghĩa là trả bằng tiền mặt." },
                { prompt: "I bought two rolls and a loaf of bread from the ___.",
                    options: ["bakery", "library", "pharmacy", "bookshop"],
                    explanation: "“Bakery” là tiệm bánh, nơi bán bánh mì ổ và bánh mì nhỏ." },
                { prompt: "Could you speak more quietly? I need to ___ on this report.",
                    options: ["concentrate", "celebrate", "travel", "laugh"],
                    explanation: "“Concentrate on” nghĩa là tập trung vào một việc. Người nói cần yên tĩnh để làm báo cáo." },
                { prompt: "I found a simple chocolate cake ___ with a list of ingredients and five steps.",
                    options: ["recipe", "receipt", "menu", "bill"],
                    explanation: "“Recipe” là công thức nấu ăn, thường có nguyên liệu và các bước thực hiện." },
                { prompt: "I checked the train ___ to find the departure times for Sunday.",
                    options: ["timetable", "platform", "driver", "station"],
                    explanation: "“Timetable” là bảng lịch trình ghi thời gian các chuyến tàu." },
                { prompt: "A ___ looked at my tooth and told me it needed a filling.",
                    options: ["dentist", "photographer", "pilot", "plumber"],
                    explanation: "“Dentist” là nha sĩ. “Filling” ở đây là miếng trám răng." },
                { prompt: "The bus was so ___ that all the seats were taken and people stood in the aisle.",
                    options: ["crowded", "empty", "private", "fresh"],
                    explanation: "“Crowded” nghĩa là đông người. Không còn ghế và hành khách phải đứng ở lối đi." },
                { prompt: "I bought some stamps to put on the ___ before mailing my letters.",
                    options: ["envelopes", "suitcases", "curtains", "shelves"],
                    explanation: "“Envelope” là phong bì. Tem được dán lên phong bì trước khi gửi thư." },
                { prompt: "On Sunday we went ___ in the hills and walked for four hours.",
                    options: ["hiking", "sailing", "skating", "fishing"],
                    explanation: "“Go hiking” là đi bộ đường dài. Bốn giờ đi bộ trên đồi là dấu hiệu phù hợp." },
                { prompt: "The museum's front door is closed. Please use the side ___ to get in.",
                    options: ["entrance", "roof", "floor", "ceiling"],
                    explanation: "“Entrance” là lối vào. “Side entrance” là lối vào bên hông." }
            ],
            [
                { answer: "shelf", explanation: "‘Shelf’ là kệ. Các chi tiết “three levels” và chỗ để khoảng ba mươi quyển sách mô tả một chiếc kệ." },
                { answer: "bring", explanation: "‘Bring … from home to the café’ nghĩa là mang đồ từ nhà đến quán cà phê." },
                { answer: "exchange", explanation: "Cấu trúc ‘exchange something for something’ nghĩa là đổi một thứ để lấy thứ khác." },
                { answer: "carefully", explanation: "‘Carefully’ là trạng từ chỉ cách kiểm tra. Tình nguyện viên xem kỹ để chắc rằng sách không thiếu trang." },
                { answer: "popular", explanation: "‘Popular with students’ nghĩa là được sinh viên ưa chuộng. Sinh viên các tòa khác còn muốn có thêm một điểm đổi sách." }
            ],
            [
                { prompt: "Nora usually helps at the stall during the week.", options: ["False", "True"],
                    explanation: "Nora có lớp trong tuần và giúp dì bán hoa vào thứ Bảy." },
                { prompt: "Nora gets to the stall before the market opens.", options: ["True", "False"],
                    explanation: "Nora đến lúc sáu giờ, sớm hơn giờ mở cửa một tiếng." },
                { prompt: "The market is usually busiest after ten in the morning.", options: ["False", "True"],
                    explanation: "Đoạn ba cho biết chợ thường đông nhất từ tám đến chín giờ." },
                { prompt: "A nearby café receives some flowers that do not sell.", options: ["True", "False"],
                    explanation: "Dì Nora mang một phần hoa chưa bán về nhà và tặng phần còn lại cho quán cà phê bên kia đường." },
                { prompt: "Nora dislikes talking to the people who come to the stall.", options: ["False", "True"],
                    explanation: "Cuối bài, Nora nói mình thích gặp nhiều người ở chợ, dù đôi khi thấy mệt." }
            ],
            [
                { prompt: "The meeting starts right ___ half past nine, not a minute earlier or later.", answers: ["at"],
                    explanation: "Dùng “at” trước giờ cụ thể. “At half past nine” là lúc chín giờ rưỡi." },
                { prompt: "There isn't any milk in the fridge, ___ there?", answers: ["is"],
                    explanation: "Vế trước phủ định với “isn't”, nên đuôi hỏi dùng dạng khẳng định “is there?”." },
                { prompt: "My sister is interested ___ learning Japanese.", answers: ["in"],
                    explanation: "Cấu trúc là “be interested in” và theo sau có thể là động từ đuôi “-ing”." },
                { prompt: "How ___ does it take to walk from here to the station?", answers: ["long"],
                    explanation: "Dùng “How long does it take …?” để hỏi mất bao lâu khi đi bộ từ đây đến ga." },
                { prompt: "This sandwich is for you, and that one is for ___, Anna. I haven't had lunch yet.", answers: ["me"],
                    explanation: "Người nói vẫn chưa ăn trưa nên chiếc bánh kia dành cho chính người nói. Sau “for” dùng đại từ tân ngữ “me”." }
            ],
            [
                { tokens: ["Could", "you", "close", "the window,", "please?"],
                    explanation: "Lời nhờ lịch sự theo mẫu “Could you + động từ nguyên mẫu …, please?”" },
                { tokens: ["The orange bag", "belongs", "to", "my sister."],
                    explanation: "Chủ ngữ “The orange bag” đi trước “belongs to”, sau đó là người sở hữu." },
                { tokens: ["Our school", "has", "a small garden", "next to", "the hall."],
                    explanation: "Dùng “has” để nói trường có một khu vườn. Cụm “next to the hall” chỉ vị trí của khu vườn." },
                { tokens: ["An", "has never", "travelled", "outside", "Viet Nam."],
                    explanation: "Trong thì hiện tại hoàn thành, “never” đứng giữa “has” và phân từ “travelled”." },
                { tokens: ["Would", "you like", "another cup", "of tea?"],
                    explanation: "Mẫu mời ai dùng thứ gì là “Would you like …?” và “another cup of tea” là một tách trà nữa." }
            ]
        ]
    },
    {
        title: "Đề 04",
        description: "Luyện tiếng Anh qua mua sắm, chăm cây và công việc tình nguyện.",
        format: "cfl",
        passages: {
            2: {
                title: "Tomatoes by the window",
                words: ["seeds", "water", "straight", "share", "proud", "sugar", "carry"],
                paragraphs: [
                    "Hoa lives in a flat without a garden, but her living room gets plenty of sun. In spring, a friend gave her some tomato (1) ___. Hoa put them just under the soil in a pot by the window. A few days later, the first green leaves appeared. She made sure the soil stayed damp by pouring a little (2) ___ on it each morning.",
                    "After a month, the tallest plant began to lean towards the window. Hoa tied it to a wooden stick so it would grow (3) ___. She moved the pot farther from the glass on particularly hot afternoons. For several weeks, nothing seemed to happen. Then small yellow flowers appeared, and tiny green tomatoes grew in their place.",
                    "By the end of the summer, there were more tomatoes than Hoa could eat alone. She decided to (4) ___ the extra ones with friends. She felt (5) ___ of her little garden because she had looked after the plants herself. Next spring, she wants to try growing peppers in a second pot."
                ]
            },
            3: {
                title: "My first week at the animal shelter",
                paragraphs: [
                    "My name is Leo. Last summer, I started helping at an animal shelter. The shelter is on the edge of town, so I take a bus there. I go on Wednesdays and Fridays after school. At weekends, two other students help instead.",
                    "On my first day, a worker called Ben showed me around. My first task was to fill the water bowls in the rooms for cats. I also helped put away some clean towels. I wanted to walk a dog, but Ben said I needed to take a short training class first.",
                    "On Friday, I went to the class. We practised putting on a dog lead and taking it off. Ben explained that some of the smaller dogs get nervous near the busy road. He showed us a quiet path behind the shelter where we could walk them.",
                    "After the class, Ben took me for a short walk with a dog named Rusty. At first, Rusty stopped every few steps. We waited until he was ready to move. By the time we got back, he was walking beside us quite happily.",
                    "I still have a lot to learn, but I like volunteering there. Next month, the shelter is having an open day. I plan to help visitors find the different rooms and tell them where to ask about adopting a pet."
                ]
            }
        },
        sections: [
            [
                { prompt: "“How often ___ your bicycle?” “Twice a week.”",
                    options: ["do you ride", "you ride", "did you rode", "are you ride"],
                    explanation: "Hỏi về thói quen dùng “How often + do + chủ ngữ + động từ nguyên mẫu?”" },
                { prompt: "We have ___ eggs, but we still need some butter.",
                    options: ["a few", "a little", "much", "any of"],
                    explanation: "“Eggs” là danh từ đếm được số nhiều. “A few eggs” nghĩa là một vài quả trứng." },
                { prompt: "My friend is ___ late for class. She always arrives early.",
                    options: ["never", "sometimes", "often", "usually"],
                    explanation: "Bạn ấy luôn đến sớm, nên “never late” diễn đạt đúng ý là không bao giờ đến muộn." },
                { prompt: "My uncle ___ me a notebook when he visited last weekend.",
                    options: ["gave", "gives", "is giving", "has given"],
                    explanation: "Chuyến thăm xảy ra cuối tuần trước. Dùng “gave”, dạng quá khứ đơn của “give”." },
                { prompt: "I usually read on the bus, but today I ___ to a podcast instead.",
                    options: ["am listening", "listens", "listening", "is listening"],
                    explanation: "Dùng hiện tại tiếp diễn “am listening” cho hành động tạm thời khác với thói quen đọc sách." },
                { prompt: "Would you like ___ us for lunch tomorrow?",
                    options: ["to join", "joining", "joined", "join"],
                    explanation: "Dùng “Would you like to + động từ” khi mời ai làm gì." },
                { prompt: "The shops in this street close ___ exactly six on Sundays and stay closed until Monday morning.",
                    options: ["at", "on", "in", "until"],
                    explanation: "Dùng “at” trước mốc giờ. “Close at six” nghĩa là đóng cửa lúc sáu giờ." },
                { prompt: "Your parcel is ___ than mine, so I'll carry it for you.",
                    options: ["heavier", "more heavy", "heaviest", "heavy"],
                    explanation: "Dùng so sánh hơn khi có “than”. Tính từ “heavy” đổi “y” thành “i” rồi thêm “-er”." },
                { prompt: "I can't open this jar. ___ you open it for me, please?",
                    options: ["Can", "Do", "Have", "Were"],
                    explanation: "Dùng “Can you …, please?” để nhờ ai đó làm một việc." },
                { prompt: "Tú finished ___ the kitchen before his guests arrived.",
                    options: ["cleaning", "to clean", "cleaned", "clean"],
                    explanation: "Khi “finish” được theo sau bởi một động từ, động từ đó dùng dạng “-ing”." }
            ],
            [
                { prompt: "I work at the front desk of a hotel and give guests their room keys. I'm a ___.",
                    options: ["receptionist", "mechanic", "dentist", "farmer"],
                    explanation: "“Receptionist” là nhân viên lễ tân, người có thể đón khách và giao chìa khóa phòng." },
                { prompt: "___ these scissors to cut the paper along the dotted line.",
                    options: ["Use", "Wear", "Stir", "Pour"],
                    explanation: "“Use” nghĩa là sử dụng. Dùng kéo để cắt giấy theo đường chấm." },
                { prompt: "This room is really ___. Could you turn on the lamp?",
                    options: ["dark", "bright", "clean", "noisy"],
                    explanation: "“Dark” nghĩa là tối. Người nói muốn bật đèn vì phòng không đủ sáng." },
                { prompt: "I can't eat this soup yet. It's so ___ that it might burn my mouth.",
                    options: ["hot", "cold", "sweet", "fresh"],
                    explanation: "“Hot” ở đây nghĩa là nóng. Súp quá nóng có thể làm bỏng miệng." },
                { prompt: "I needed to cross the river, so I walked over the ___.",
                    options: ["bridge", "bus stop", "train station", "market"],
                    explanation: "“Bridge” là cây cầu dùng để đi qua sông hoặc qua một chướng ngại vật." },
                { prompt: "The café gives students a ten per cent ___ on drinks.",
                    options: ["discount", "receipt", "refund", "increase"],
                    explanation: "“Discount” là khoản giảm giá. Quán giảm mười phần trăm giá đồ uống cho sinh viên." },
                { prompt: "Before we serve lunch, please ___ the table with plates and forks.",
                    options: ["set", "fold", "push", "move"],
                    explanation: "“Set the table” nghĩa là bày bàn ăn, bao gồm chuẩn bị đĩa, dĩa và các vật dụng cần dùng." },
                { prompt: "My phone is on the top ___. I can't reach it without a chair.",
                    options: ["shelf", "carpet", "pillow", "mat"],
                    explanation: "“Top shelf” là ngăn kệ cao nhất. Người nói cần ghế để với tới điện thoại." },
                { prompt: "Please ___ the bus at the library stop and walk towards the park.",
                    options: ["get off", "turn off", "take off", "put off"],
                    explanation: "“Get off the bus” là xuống xe buýt." },
                { prompt: "It will be cold tonight, so take an extra ___ for your bed.",
                    options: ["blanket", "mirror", "plate", "clock"],
                    explanation: "“Blanket” là chăn hay mền, dùng để giữ ấm khi ngủ." }
            ],
            [
                { answer: "seeds", explanation: "‘Tomato seeds’ là hạt cà chua. Hoa gieo chúng xuống đất, sau đó lá non xuất hiện." },
                { answer: "water", explanation: "‘Water’ là nước. Hoa tưới một ít mỗi sáng để giữ đất ẩm." },
                { answer: "straight", explanation: "‘Grow straight’ nghĩa là mọc thẳng. Hoa buộc thân cây vào que vì cây đang bị nghiêng." },
                { answer: "share", explanation: "‘Share … with friends’ nghĩa là chia sẻ với bạn bè. Hoa có nhiều cà chua hơn mức có thể ăn hết." },
                { answer: "proud", explanation: "‘Feel proud of’ nghĩa là cảm thấy tự hào về điều gì. Hoa đã tự tay chăm sóc vườn nhỏ của mình." }
            ],
            [
                { prompt: "Leo volunteers at the shelter two days a week.", options: ["True", "False"],
                    explanation: "Leo đi vào thứ Tư và thứ Sáu. Hai sinh viên khác phụ trách cuối tuần." },
                { prompt: "On Leo's first day, Ben asked him to take a dog for a walk.", options: ["False", "True"],
                    explanation: "Ngày đầu, Leo đổ nước vào bát và cất khăn. Ben nói cậu cần học một buổi trước khi dắt chó đi dạo." },
                { prompt: "Ben showed the volunteers a quiet route behind the shelter.", options: ["True", "False"],
                    explanation: "Trong buổi hướng dẫn, Ben chỉ một lối đi yên tĩnh phía sau trạm cứu hộ." },
                { prompt: "Rusty walked easily beside Leo from the beginning of the walk.", options: ["False", "True"],
                    explanation: "Lúc đầu Rusty dừng lại sau mỗi vài bước. Chú chó chỉ đi thoải mái hơn vào cuối buổi." },
                { prompt: "Leo wants to guide visitors during the shelter's open day.", options: ["True", "False"],
                    explanation: "Leo định giúp khách tìm các phòng và chỉ cho họ nơi hỏi về việc nhận nuôi thú cưng." }
            ],
            [
                { prompt: "This is my notebook. It belongs ___ me.", answers: ["to"],
                    explanation: "Cụm “belong to somebody” nghĩa là thuộc về ai đó." },
                { prompt: "The new train is faster ___ the old one.", answers: ["than"],
                    explanation: "Dùng “than” sau tính từ so sánh hơn “faster” để nối hai đối tượng được so sánh." },
                { prompt: "What ___ the volunteers doing right now?", answers: ["are"],
                    explanation: "Câu hỏi hiện tại tiếp diễn với chủ ngữ số nhiều “the volunteers” dùng “are”." },
                { prompt: "I went to the shop ___ buy a birthday card.", answers: ["to"],
                    explanation: "Dùng “to buy” để nói mục đích của việc đi đến cửa hàng." },
                { prompt: "Why ___ you miss the bus yesterday?", answers: ["did"],
                    explanation: "Câu hỏi quá khứ đơn dùng “did” trước chủ ngữ. Động từ chính “miss” giữ nguyên dạng." }
            ],
            [
                { tokens: ["Is", "there", "a cash machine", "near", "this hotel?"],
                    explanation: "Câu hỏi bắt đầu bằng “Is there …?” để hỏi có máy rút tiền gần khách sạn không." },
                { tokens: ["My brother", "can't", "find", "his glasses."],
                    explanation: "Sau chủ ngữ là “can't”, động từ nguyên mẫu “find” và tân ngữ “his glasses”." },
                { tokens: ["Have", "you ever", "tried", "making", "bread?"],
                    explanation: "Câu hỏi trải nghiệm có dạng “Have you ever + phân từ?” Ở đây “tried making bread” nghĩa là từng thử làm bánh mì." },
                { tokens: ["The blue jacket", "is cheaper", "than", "the black one."],
                    explanation: "Dạng so sánh hơn là “cheaper than”. “The black one” là chiếc áo khoác màu đen." },
                { tokens: ["I", "don't know", "how", "to get", "to the station."],
                    explanation: "Sau “don't know”, cụm “how to get to the station” nghĩa là cách đi đến ga." }
            ]
        ]
    },
    {
        title: 'Đề 05',
        description: 'Vườn rau trên sân thượng và công việc ở hồ bơi.',
        format: 'cfl',
        passages: {
            2: {
                title: 'A garden on the roof',
                paragraphs: [
                    'Lan is a first-year student at Green Hill College. Every (1) ___ morning, she meets four classmates on the roof of the music building. There were only a few chairs there last year. Now the students grow food in large wooden boxes. Their teacher helped them build the boxes, but Lan and her friends look after the garden themselves.',
                    'In March, the students (2) ___ tomato seeds in small pots near a sunny window. When the young plants are big enough, they move them to the roof. On dry days, the students (3) ___ the plants with rain from a large barrel. Two members visit the garden after class to check that the plants have enough water.',
                    'The group does not sell the vegetables. Instead, the students (4) ___ them with neighbours and teachers. Lan saves a small basket of tomatoes for a cook at the local (5) ___, where her family buys fruit and fish. She enjoys talking to the cook about simple dishes they can make with the tomatoes.'
                ],
                words: ['Saturday', 'plant', 'water', 'share', 'market', 'carry', 'keys']
            },
            3: {
                title: 'An’s job at the swimming pool',
                paragraphs: [
                    'An is an assistant at the Maple Street swimming pool. She works from Tuesday to Saturday and starts at half past six in the morning. The pool opens at seven, so she has thirty minutes to get ready before the first swimmers arrive. Many of them swim for half an hour before they go to work.',
                    'Each morning, she reads a short note from the evening staff. Then she puts clean swim caps on a shelf near the front desk. Swimmers who forget their caps can buy one there. They cannot go into the pool without a cap.',
                    'On Tuesdays and Thursdays, An also helps with a swimming class for children. She takes the children to the side of the pool and gives them boards to hold in the water. The teacher goes into the water with the children while An stays at the side. The parents can watch the class from seats on the other side of a glass door.',
                    'After lunch, An checks the box for lost items. She writes down where each item was found and when it arrived at the desk. The pool keeps lost items for one week. If nobody comes to collect them, the manager gives them to a local charity shop.',
                    'An started this job six months ago. She rides her bicycle to work on most days because the pool is close to her home. On rainy days, she takes the bus. She likes meeting people from her neighbourhood every morning.'
                ]
            }
        },
        sections: [
            [
                {
                    prompt: 'Minh usually ___ to work by bicycle, but today he is taking the train.',
                    options: ['goes', 'go', 'going', 'went'],
                    explanation: 'Dùng hiện tại đơn cho thói quen. Chủ ngữ “Minh” là số ít nên dùng “goes”.'
                },
                {
                    prompt: 'Mai ___ her bag at school yesterday.',
                    options: ['left', 'leaves', 'is leaving', 'leave'],
                    explanation: '“Yesterday” là mốc trong quá khứ. Dạng quá khứ đơn của “leave” là “left”.'
                },
                {
                    prompt: 'How ___ eggs do we need for the cake?',
                    options: ['many', 'much', 'any', 'little'],
                    explanation: 'Dùng “how many” để hỏi số lượng với danh từ đếm được số nhiều như “eggs”.'
                },
                {
                    prompt: 'My desk is ___ than yours, but we both have enough space.',
                    options: ['smaller', 'small', 'smallest', 'more small'],
                    explanation: 'Có “than” nên cần dạng so sánh hơn. Với “small”, thêm “-er” thành “smaller”.'
                },
                {
                    prompt: 'My sister is busy. She ___ dinner in the kitchen right now.',
                    options: ['is making', 'made', 'make', 'has made'],
                    explanation: '“Right now” cho biết việc đang diễn ra. Dùng “is + making” với chủ ngữ “she”.'
                },
                {
                    prompt: 'There ___ a small shop on this street ten years ago.',
                    options: ['was', 'is', 'are', 'be'],
                    explanation: '“Ten years ago” chỉ quá khứ. Dùng “there was” để nói từng có một nơi nào đó trong quá khứ.'
                },
                {
                    prompt: 'The sign says “No food or drinks.” Visitors ___ bring them inside.',
                    options: ['must not', 'do not have to', 'had better', 'would rather'],
                    explanation: '“Must not” diễn tả điều bị cấm. “Do not have to” diễn tả việc không bắt buộc.'
                },
                {
                    prompt: 'Mia loves ___ photos of flowers in the park.',
                    options: ['taking', 'takes', 'take', 'took'],
                    explanation: '“Love” có thể đi với V-ing để nói về sở thích. Trong các đáp án, “taking” là dạng đúng.'
                },
                {
                    prompt: 'Tom went to the station ___ his friend after work.',
                    options: ['to meet', 'met', 'meets', 'meet'],
                    explanation: '“To meet” chỉ mục đích Tom đến ga, tức là để gặp bạn.'
                },
                {
                    prompt: 'After the cooking class, the students cleaned the kitchen by ___.',
                    options: ['themselves', 'ourselves', 'itself', 'yourself'],
                    explanation: 'Chủ ngữ “the students” là ngôi thứ ba số nhiều, dùng đại từ phản thân “themselves”.'
                }
            ],
            [
                {
                    prompt: 'The party needs a bigger ___ with enough space for 200 people.',
                    options: ['room', 'plate', 'window', 'door'],
                    explanation: '“Room” là căn phòng, nơi có thể chứa đủ số khách đến dự tiệc.'
                },
                {
                    prompt: 'The clock stopped. I had to ___ the old battery with a new one.',
                    options: ['replace', 'borrow', 'display', 'measure'],
                    explanation: '“Replace A with B” nghĩa là thay A bằng B.'
                },
                {
                    prompt: 'Our school will ___ the train tickets for the trip, so you do not have to bring money.',
                    options: ['pay for', 'ask for', 'look at', 'wait for'],
                    explanation: '“Pay for” nghĩa là trả tiền cho một món hàng hoặc dịch vụ. Trường sẽ trả tiền vé tàu.'
                },
                {
                    prompt: 'My uncle used old newspapers to make new paper. He showed us how to ___ them.',
                    options: ['recycle', 'deliver', 'collect', 'print'],
                    explanation: '“Recycle” nghĩa là tái chế, tức dùng vật liệu cũ để làm sản phẩm mới.'
                },
                {
                    prompt: 'I keep a copy of each ___ as proof that I have already paid.',
                    options: ['receipt', 'agenda', 'invitation', 'instruction'],
                    explanation: '“Receipt” là biên lai xác nhận việc thanh toán.'
                },
                {
                    prompt: 'Every nurse in the clinic wears the same blue ___ at work.',
                    options: ['uniform', 'recipe', 'ticket', 'label'],
                    explanation: '“Uniform” là đồng phục, quần áo chung của người làm cùng một công việc.'
                },
                {
                    prompt: 'The library is ___ the café. You can see it just across the street.',
                    options: ['opposite', 'behind', 'below', 'inside'],
                    explanation: '“Opposite” nghĩa là ở phía đối diện. “Across the street” cho biết thư viện ở bên kia đường.'
                },
                {
                    prompt: 'Can you ___ me your umbrella? I will give it back this evening.',
                    options: ['lend', 'borrow', 'keep', 'find'],
                    explanation: '“Lend” là cho mượn. Người nói sẽ nhận rồi trả lại chiếc ô.'
                },
                {
                    prompt: 'The café uses ___ bread from the bakery next door. It is made every morning.',
                    options: ['fresh', 'frozen', 'stale', 'mouldy'],
                    explanation: '“Fresh” nghĩa là mới làm hoặc còn tươi. Bánh mì ở đây được làm mỗi sáng.'
                },
                {
                    prompt: 'Use the main ___ to go into the museum. The side door is closed.',
                    options: ['entrance', 'ceiling', 'kitchen', 'corner'],
                    explanation: '“Entrance” là lối vào. Khách phải đi qua lối chính vì cửa bên đang đóng.'
                }
            ],
            [
                { answer: 'Saturday', explanation: 'Trước “morning” cần tên một ngày. Cụm “Saturday morning” nghĩa là sáng thứ Bảy.' },
                { answer: 'plant', explanation: '“Plant seeds” nghĩa là gieo hạt. Các bạn gieo hạt cà chua vào chậu.' },
                { answer: 'water', explanation: '“Water the plants” nghĩa là tưới cây. Nhóm dùng nước mưa hứng trong thùng.' },
                { answer: 'share', explanation: '“Share something with somebody” nghĩa là chia sẻ thứ gì với ai. Nhóm chia rau cho hàng xóm và giáo viên.' },
                { answer: 'market', explanation: 'Chi tiết gia đình mua trái cây và cá ở đó cho biết đây là “market”, tức chợ.' }
            ],
            [
                { prompt: 'An starts work before the pool opens.', options: ['True', 'False'], explanation: 'An bắt đầu lúc 6 giờ 30. Hồ bơi mở cửa lúc 7 giờ.' },
                { prompt: 'Swimmers can use the pool without a swim cap.', options: ['False', 'True'], explanation: 'Đoạn 2 nói khách phải đội mũ bơi mới được xuống nước.' },
                { prompt: 'An gets into the water during the children’s classes.', options: ['False', 'True'], explanation: 'Giáo viên xuống nước cùng trẻ. An ở trên thành hồ.' },
                { prompt: 'The pool keeps lost items for one week.', options: ['True', 'False'], explanation: 'Đoạn 4 nêu rõ hồ bơi giữ đồ thất lạc trong một tuần.' },
                { prompt: 'An takes the bus to work when it rains.', options: ['True', 'False'], explanation: 'Đoạn cuối nói cô đi xe buýt vào những ngày mưa.' }
            ],
            [
                { prompt: 'Use the correct form of the word in brackets: Julie ___ (walk) to school every day.', answers: ['walks'], explanation: 'Thói quen hằng ngày dùng hiện tại đơn. Chủ ngữ “Julie” đi với “walks”.' },
                { prompt: 'Use a preposition of exact time: The museum opens ___ 9:30 a.m.', answers: ['at'], explanation: 'Dùng “at” trước giờ cụ thể.' },
                { prompt: 'Use the plural form: I have one dictionary, and Hoa has two ___.', answers: ['dictionaries'], explanation: '“Dictionary” có phụ âm trước “y”, vì vậy dạng số nhiều đổi “y” thành “-ies”.' },
                { prompt: 'Use the correct form of the word in brackets: This bag is ___ (heavy) than the red one.', answers: ['heavier'], explanation: 'So sánh hơn của “heavy” là “heavier”.' },
                { prompt: 'Use the correct form of the word in brackets: Mia and her friends ___ (be) at the park yesterday.', answers: ['were'], explanation: 'Chủ ngữ số nhiều và thời điểm “yesterday” yêu cầu “were”.' }
            ],
            [
                { tokens: ['Where', 'does your brother', 'play', 'basketball?'], explanation: 'Câu hỏi có từ để hỏi dùng “Where + does + chủ ngữ + động từ nguyên mẫu?”.' },
                { tokens: ['Our', 'neighbours', 'have', 'two small dogs.'], explanation: 'Câu khẳng định theo trật tự chủ ngữ “Our neighbours”, động từ “have”, rồi đến tân ngữ.' },
                { tokens: ['Please', 'put', 'your name', 'on the form.'], explanation: 'Lời yêu cầu lịch sự bắt đầu bằng “Please” và theo sau là động từ nguyên mẫu “put”.' },
                { tokens: ['The blue jacket', 'is', 'cheaper', 'than the black one.'], explanation: 'So sánh hơn dùng “cheaper than”, sau đó là đối tượng được dùng để so sánh.' },
                { tokens: ['I', 'did not', 'buy', 'any tomatoes.'], explanation: 'Câu phủ định quá khứ đơn dùng “did not” rồi đến động từ nguyên mẫu “buy”.' }
            ]
        ]
    },
    {
        title: 'Đề 06',
        description: 'Chương trình phát thanh sinh viên và công việc ở thủy cung.',
        format: 'cfl',
        passages: {
            2: {
                title: 'A student radio show',
                paragraphs: [
                    'Jin studies art at Oak Town College. Every Wednesday afternoon, he goes to a small room in the student (1) ___ to make a radio show. He started the show last October with his friend Eva. Each week they talk to a different student about a club, a sport or an interesting hobby.',
                    'Before each interview, Jin writes five (2) ___ for the guest. He keeps them short so the guest has plenty of time to speak. Sometimes Eva asks an extra question if the answer is interesting. They (3) ___ the show in the small room using two microphones and a college laptop.',
                    'Each show is about ten (4) ___ long. Eva checks the sound before she puts the show on the club website. Students can (5) ___ to any show for free when they have time. Some play the latest show on the bus on Monday morning. Jin now wants to make a special show about the college’s old theatre.'
                ],
                words: ['centre', 'questions', 'record', 'minutes', 'listen', 'labels', 'carry']
            },
            3: {
                title: 'Ravi’s weekend job at the aquarium',
                paragraphs: [
                    'Ravi studies design during the week and works at the North Bay Aquarium at weekends. He started in April. His shift begins at nine in the morning, but he arrives fifteen minutes early so he can change into his green work shirt before the doors open. His father drives him on Saturdays, but on Sundays Ravi travels by bus.',
                    'In the morning, Ravi works near the entrance. He gives visitors a map and tells them where to find the tanks and the café. Many visitors ask about the large turtles. The turtles live on the ground floor, directly opposite the gift shop. There are benches beside the tank where families can sit and watch the turtles.',
                    'At eleven, Ravi brings a group of visitors to the small theatre for a talk about sea animals. The talk lasts twenty minutes. Ravi does not give the talk. A guide speaks to the group while Ravi answers questions at the entrance.',
                    'After lunch, Ravi helps in the gift shop. He puts books and postcards on the shelves and helps visitors find things. The shop also sells soft toys that look like the animals in the tanks. The busiest time is between two and three in the afternoon, when many families stop in the shop before they go home.',
                    'On Sunday evenings, Ravi counts the maps left at the front desk. If there are fewer than fifty, he sends an email to the office and asks for more. His favourite part of the job is meeting families who have never visited an aquarium before.'
                ]
            }
        },
        sections: [
            [
                {
                    prompt: 'Look! It ___ outside. Let’s take an umbrella.',
                    options: ['is raining', 'rain', 'raining', 'rained'],
                    explanation: '“Look!” cho thấy người nói đang quan sát việc diễn ra lúc nói. Dùng “is raining”.'
                },
                {
                    prompt: 'What time ___ the shop close on Fridays?',
                    options: ['does', 'do', 'is', 'has'],
                    explanation: 'Câu hỏi hiện tại đơn với chủ ngữ số ít “the shop” dùng trợ động từ “does”.'
                },
                {
                    prompt: 'It was ___ cold to sit outside for lunch, so we went indoors.',
                    options: ['too', 'enough', 'many', 'such'],
                    explanation: '“Too + tính từ + to + động từ” cho biết mức độ vượt quá mức cho phép để làm việc gì.'
                },
                {
                    prompt: 'I bought ___ umbrella yesterday because heavy rain was expected.',
                    options: ['an', 'a', 'some', 'many'],
                    explanation: '“Umbrella” là danh từ đếm được số ít bắt đầu bằng âm nguyên âm nên dùng “an”.'
                },
                {
                    prompt: 'Yến is tired because she ___ go to bed before midnight.',
                    options: ['does not usually', 'is not usually', 'do not usually', 'not usually does'],
                    explanation: 'Phủ định hiện tại đơn với chủ ngữ số ít dùng “does not”. “Usually” đứng trước động từ chính “go”.'
                },
                {
                    prompt: 'Would you like ___ lunch with us?',
                    options: ['to have', 'having', 'have', 'had'],
                    explanation: 'Dùng “would like + to + động từ” trong lời mời hoặc để hỏi ai muốn làm gì.'
                },
                {
                    prompt: 'This is the ___ sandwich on the menu. All the others cost more.',
                    options: ['cheapest', 'cheaper', 'cheap', 'more cheap'],
                    explanation: 'Cụm “the cheapest” là dạng so sánh nhất. Chiếc bánh này rẻ hơn tất cả các món còn lại.'
                },
                {
                    prompt: 'My parents and I ___ the train to the beach last weekend.',
                    options: ['took', 'take', 'are taking', 'takes'],
                    explanation: '“Last weekend” là thời điểm đã qua. Quá khứ đơn của “take” là “took”.'
                },
                {
                    prompt: 'Can you ___ me with this box?',
                    options: ['help', 'to help', 'helping', 'helps'],
                    explanation: 'Sau động từ khuyết thiếu “can”, dùng động từ nguyên mẫu không có “to”.'
                },
                {
                    prompt: 'Could I have ___ milk in my tea, please?',
                    options: ['some', 'many', 'a', 'few'],
                    explanation: '“Milk” là danh từ không đếm được. “Some” phù hợp khi đề nghị được cho một ít sữa.'
                }
            ],
            [
                {
                    prompt: 'First, ___ the banana. Then put it in the bowl without its skin.',
                    options: ['peel', 'wash', 'boil', 'weigh'],
                    explanation: '“Peel” nghĩa là bóc hoặc gọt vỏ. Phần sau cho biết cần bỏ vỏ chuối.'
                },
                {
                    prompt: 'This model is currently out of ___. The store expects another delivery tomorrow.',
                    options: ['stock', 'order', 'time', 'control'],
                    explanation: '“Out of stock” nghĩa là hết hàng. Cửa hàng dự kiến nhập thêm hàng vào ngày mai.'
                },
                {
                    prompt: 'We need a ___ who can fly the small plane safely.',
                    options: ['pilot', 'mechanic', 'waiter', 'painter'],
                    explanation: '“Pilot” nghĩa là phi công, người điều khiển máy bay.'
                },
                {
                    prompt: 'The red T-shirt is too big. Do you have it in a smaller ___?',
                    options: ['size', 'colour', 'price', 'shop'],
                    explanation: '“Size” là kích cỡ. Người mua muốn một chiếc áo cùng kiểu nhưng nhỏ hơn.'
                },
                {
                    prompt: 'Take this ___ with you. It shows all the paths from the car park to the beach.',
                    options: ['map', 'menu', 'list', 'note'],
                    explanation: '“Map” là bản đồ. Bản đồ này cho biết những đường đi từ bãi xe ra bãi biển.'
                },
                {
                    prompt: 'The lift is full. Let’s take the ___ to the second floor.',
                    options: ['stairs', 'shelves', 'tiles', 'curtains'],
                    explanation: '“Take the stairs” nghĩa là đi cầu thang bộ. Đây là cách lên tầng hai khi thang máy đã đầy.'
                },
                {
                    prompt: 'The music is too loud. Could you ___ the volume?',
                    options: ['turn down', 'pick up', 'put on', 'look for'],
                    explanation: '“Turn down the volume” nghĩa là giảm âm lượng.'
                },
                {
                    prompt: 'The weather ___ says it will be sunny all weekend.',
                    options: ['forecast', 'inventory', 'document', 'profile'],
                    explanation: '“Weather forecast” nghĩa là dự báo thời tiết.'
                },
                {
                    prompt: 'You can get a student ___ with a valid campus card. Your ticket will cost 20 percent less.',
                    options: ['discount', 'deposit', 'credit', 'budget'],
                    explanation: '“Discount” là khoản giảm giá. Mức giảm trong câu là 20 phần trăm.'
                },
                {
                    prompt: 'Meet me at the bus ___. The number 16 bus stops there every ten minutes.',
                    options: ['stop', 'office', 'street', 'gate'],
                    explanation: '“Bus stop” là điểm dừng xe buýt.'
                }
            ],
            [
                { answer: 'centre', explanation: '“Student centre” là trung tâm sinh viên, nơi có phòng để làm chương trình.' },
                { answer: 'questions', explanation: 'Jin chuẩn bị câu hỏi trước cuộc phỏng vấn. Sau số “five” cần danh từ số nhiều “questions”.' },
                { answer: 'record', explanation: 'Họ thu âm chương trình bằng hai micrô và một máy tính. “Record” nghĩa là thu âm.' },
                { answer: 'minutes', explanation: '“Ten minutes long” nghĩa là dài mười phút, phù hợp với một chương trình ngắn.' },
                { answer: 'listen', explanation: '“Listen to a show” nghĩa là nghe một chương trình.' }
            ],
            [
                { prompt: 'Ravi’s shift begins at 8:45 a.m.', options: ['False', 'True'], explanation: 'Ca làm bắt đầu lúc 9 giờ. 8 giờ 45 là giờ Ravi có mặt để thay đồ.' },
                { prompt: 'The large turtles are on the ground floor.', options: ['True', 'False'], explanation: 'Đoạn 2 nói các con rùa lớn ở tầng trệt, đối diện cửa hàng quà tặng.' },
                { prompt: 'Ravi gives the talk about sea animals.', options: ['False', 'True'], explanation: 'Người hướng dẫn trình bày. Ravi đưa khách đến phòng rồi trả lời câu hỏi tại lối vào.' },
                { prompt: 'The gift shop is busiest between 2 p.m. and 3 p.m.', options: ['True', 'False'], explanation: 'Đoạn 4 nói cửa hàng đông nhất trong khoảng 2 đến 3 giờ chiều.' },
                { prompt: 'Ravi checks the number of maps on Saturday evenings.', options: ['False', 'True'], explanation: 'Đoạn cuối nói Ravi đếm bản đồ còn lại vào tối Chủ nhật.' }
            ],
            [
                { prompt: 'Use the correct form of the word in brackets: Dad ___ (wash) the car yesterday.', answers: ['washed'], explanation: '“Yesterday” yêu cầu quá khứ đơn. Thêm “-ed” vào “wash”.' },
                { prompt: 'Complete with a preposition: The cups are ___ the cupboard. I put them inside it.', answers: ['in', 'inside'], explanation: 'Cả “in” và “inside” đều diễn tả các chiếc cốc ở bên trong tủ.' },
                { prompt: 'Use the correct form of the word in brackets: My parents are ___ (watch) a film right now.', answers: ['watching'], explanation: '“Right now” chỉ việc đang diễn ra. Sau “are” cần dạng V-ing “watching”.' },
                { prompt: 'Use the plural form: One child is reading. The other three ___ are playing.', answers: ['children'], explanation: '“Children” là dạng số nhiều bất quy tắc của “child”.' },
                { prompt: 'Use an indefinite article: She bought ___ apple at the market.', answers: ['an'], explanation: '“Apple” bắt đầu bằng âm nguyên âm nên dùng mạo từ “an”.' }
            ],
            [
                { tokens: ['What time', 'does', 'the bank', 'open?'], explanation: 'Câu hỏi hiện tại đơn với chủ ngữ số ít có trật tự “What time + does + chủ ngữ + động từ nguyên mẫu?”.' },
                { tokens: ['There are', 'three chairs', 'next to', 'the door.'], explanation: '“There are” giới thiệu danh từ số nhiều “three chairs”. “Next to the door” chỉ vị trí.' },
                { tokens: ['This morning,', 'I gave', 'a postcard', 'to my aunt.'], explanation: 'Cụm thời gian có dấu phẩy đứng đầu. Trật tự sau đó là “gave + vật + to + người nhận”.' },
                { tokens: ['Lucas', 'has never', 'visited', 'this museum.'], explanation: 'Trong thì hiện tại hoàn thành, “never” đứng sau trợ động từ “has” và trước phân từ “visited”.' },
                { tokens: ['You can', 'send', 'your photo', 'by email.'], explanation: 'Sau “can” là động từ nguyên mẫu “send”, theo sau bởi tân ngữ và phương thức gửi.' }
            ]
        ]
    },
    {
        title: 'Đề 07',
        description: 'Ôn ngữ pháp và từ vựng qua các tình huống ở trường, cửa hàng và hồ bơi.',
        format: 'cfl',
        passages: {
            2: {
                title: 'A Bicycle for My Sister',
                paragraphs: [
                    'Last summer, my sister Linh wanted to ride to the park with her friends. She had a bicycle, but one of its wheels made a strange noise. Our neighbour Mr Reed showed us how to (1) ___ it. He let us use his tools and worked with us for an hour. Linh was pleased when she could ride her bicycle again.',
                    'The next weekend, Mr Reed invited us to a bike club. The club meets on Sunday mornings behind the sports centre. At first, I was (2) ___ because I did not know anyone there. A girl called Emma said hello and showed me where to leave my bag. After that, I felt better. We checked our bikes together before we left.',
                    'We took the (3) ___ road to the lake because the main road was very busy. We started to get hungry, so we stopped for a (4) ___ near a small bridge. Linh brought some fruit for everyone. After the ride, she said she wanted to (5) ___ the club. Now we both go there twice a month.'
                ],
                words: ['fix', 'nervous', 'quiet', 'snack', 'join', 'meeting', 'heavy']
            },
            3: {
                title: 'My Saturday Job at the Pool',
                paragraphs: [
                    'My name is Beth, and I work at the front desk of a public swimming pool. I am also a college student, so I only work there on Saturdays during the school year. My shift starts at eight in the morning. I live near the pool and usually walk to work, even when it is cold.',
                    'Before the doors open, I turn on the computer and put the signs outside. One of the signs shows when swimming lessons start. The pool opens at half past eight, but the first lesson starts at nine. Some families arrive early, so I show them where they can wait.',
                    'I sell tickets and answer questions about classes. Children under eight must go into the water with an adult. Sometimes a parent asks if an older brother or sister can take the child in. If I am not sure what to say, I ask my manager, Sam, for help.',
                    'Our busiest time is just before lunch. I do not go to the café at that time. I usually take a break at about two, when another worker can sit at the desk. I bring lunch from home, but I sometimes buy coffee from the café.',
                    'Last month I started taking a swimming lesson after work. It is for adults who want to swim better. I knew how to swim before the lesson, but I could only swim a short distance. Now I can swim across the whole pool without stopping.'
                ]
            }
        },
        sections: [
            [
                { prompt: 'What time ___ the library close on Fridays?', options: ['does', 'do', 'is', 'are'], explanation: 'Câu hỏi hiện tại đơn với chủ ngữ số ít “the library” dùng “does” và động từ nguyên mẫu “close”.' },
                { prompt: 'I ___ my lunch at home yesterday, so I bought a sandwich.', options: ['forgot', 'forget', 'forgets', 'am forgetting'], explanation: '“Yesterday” cho biết sự việc đã xảy ra. “Forgot” là dạng quá khứ của “forget”.' },
                { prompt: 'Listen! Someone ___ at the front door.', options: ['is knocking', 'are knocking', 'knock', 'knocked'], explanation: '“Listen!” hướng sự chú ý vào việc đang diễn ra. “Someone” là số ít nên dùng “is knocking”.' },
                { prompt: 'How ___ chairs do we need for the meeting?', options: ['many', 'much', 'long', 'often'], explanation: '“Chairs” là danh từ đếm được số nhiều, nên câu hỏi về số lượng dùng “how many”.' },
                { prompt: 'This phone is ___ than my old one.', options: ['lighter', 'lightest', 'more light', 'as light'], explanation: '“Than” đi với so sánh hơn. Tính từ ngắn “light” thêm “-er” thành “lighter”.' },
                { prompt: 'I live a long way from school, so ___ the bus in the morning.', options: ['I usually take', 'usually I taking', 'I take usually', 'I take the usually'], explanation: 'Trạng từ tần suất “usually” đứng trước động từ thường “take”.' },
                { prompt: 'Leo enjoys ___ models in his free time.', options: ['making', 'make', 'to make', 'makes'], explanation: 'Sau “enjoy” dùng động từ dạng “-ing”.' },
                { prompt: 'I went to the computer room ___ my homework.', options: ['to print', 'printing', 'print', 'printed'], explanation: 'Dùng “to” kèm động từ nguyên mẫu để chỉ mục đích đến phòng máy.' },
                { prompt: 'We don’t have ___ eggs left, so we can’t make an omelette.', options: ['any', 'every', 'one', 'a'], explanation: '“Any” thường dùng trong câu phủ định với danh từ đếm được số nhiều, ở đây là “eggs”.' },
                { prompt: 'There ___ a small shop next to the sports centre.', options: ['is', 'are', 'be', 'have'], explanation: 'Danh từ theo sau là số ít, nên dùng “There is”.' }
            ],
            [
                { prompt: 'Could I ___ your ruler for a minute? I’ll give it back after class.', options: ['borrow', 'sell', 'break', 'lose'], explanation: '“Borrow” là mượn một thứ từ người khác rồi trả lại.' },
                { prompt: 'Keep the ___. It shows how much you paid.', options: ['receipt', 'menu', 'map', 'timetable'], explanation: '“Receipt” là biên lai xác nhận số tiền đã thanh toán.' },
                { prompt: 'The books are all on the shelf and the desks are clear. The room looks very ___.', options: ['tidy', 'crowded', 'dark', 'expensive'], explanation: 'Sách được xếp lên kệ, bàn không có đồ bày bừa. “Tidy” nghĩa là gọn gàng.' },
                { prompt: 'There are three people ahead of us. Please wait your ___.', options: ['turn', 'ticket', 'class', 'trip'], explanation: '“Wait your turn” nghĩa là chờ đến lượt mình.' },
                { prompt: 'We must leave now to ___ the last bus home.', options: ['catch', 'bring', 'invite', 'lend'], explanation: '“Catch the bus” là đón, đi kịp chuyến xe buýt.' },
                { prompt: 'My phone battery is almost empty. Have you got a ___ I can use?', options: ['charger', 'speaker', 'mirror', 'pencil'], explanation: '“Charger” là bộ sạc dùng khi pin điện thoại sắp hết.' },
                { prompt: 'Please be ___. The baby is asleep.', options: ['quiet', 'ready', 'careless', 'polite'], explanation: '“Quiet” nghĩa là giữ yên lặng, phù hợp khi em bé đang ngủ.' },
                { prompt: 'You can buy medicine at the ___ across the street.', options: ['pharmacy', 'playground', 'bakery', 'cinema'], explanation: '“Pharmacy” là nhà thuốc.' },
                { prompt: 'The last ___ got off the bus at the station.', options: ['passenger', 'pilot', 'cashier', 'cook'], explanation: '“Passenger” là hành khách, ở đây là người đi xe buýt.' },
                { prompt: 'We have worked for two hours. Let’s take a short ___.', options: ['break', 'price', 'chance', 'message'], explanation: '“Take a break” là nghỉ giải lao.' }
            ],
            [
                { answer: 'fix', explanation: 'Bánh xe phát ra tiếng lạ. “Fix” nghĩa là sửa và phù hợp với việc dùng dụng cụ.' },
                { answer: 'nervous', explanation: 'Cụm “did not know anyone” cho thấy người kể cảm thấy hồi hộp vì chưa quen ai.' },
                { answer: 'quiet', explanation: '“Quiet” mô tả con đường ít xe, đối lập với đường lớn đông đúc.' },
                { answer: 'snack', explanation: '“Stop for a snack” là dừng lại ăn nhẹ. Linh mang trái cây cho mọi người.' },
                { answer: 'join', explanation: '“Join the club” nghĩa là tham gia câu lạc bộ, phù hợp với việc hai chị em sau đó đi đều đặn.' }
            ],
            [
                { prompt: 'Beth works at the pool every weekday during the school year.', options: ['False', 'True'], explanation: 'Trong năm học, Beth chỉ làm việc vào thứ Bảy.' },
                { prompt: 'The pool opens thirty minutes before the first lesson starts.', options: ['True', 'False'], explanation: 'Hồ mở lúc 8 giờ 30, còn lớp đầu tiên bắt đầu lúc 9 giờ.' },
                { prompt: 'A seven-year-old child must have an adult in the water with them.', options: ['True', 'False'], explanation: 'Theo bài đọc, trẻ dưới tám tuổi phải xuống nước cùng người lớn.' },
                { prompt: 'Beth usually buys lunch from the pool café.', options: ['False', 'True'], explanation: 'Beth mang cơm trưa từ nhà. Thỉnh thoảng cô chỉ mua cà phê ở quán.' },
                { prompt: 'Beth could already swim a little before she started taking lessons.', options: ['True', 'False'], explanation: 'Trước khi học, Beth đã biết bơi nhưng chỉ bơi được một đoạn ngắn.' }
            ],
            [
                { prompt: 'The chemistry room is next ___ the library.', answers: ['to'], explanation: '“Next to” có nghĩa là ở ngay bên cạnh.' },
                { prompt: '“How ___ CDs are in the box?” “Six.”', answers: ['many'], explanation: '“How many” hỏi số lượng của danh từ đếm được số nhiều.' },
                { prompt: '“What ___ your brother do for work?” “He’s a bus driver.”', answers: ['does'], explanation: 'Câu hỏi hiện tại đơn với chủ ngữ ngôi thứ ba số ít dùng “does”.' },
                { prompt: 'There are twelve months ___ a year.', answers: ['in'], explanation: 'Dùng “in” trong “in a year” để nói số tháng có trong một năm.' },
                { prompt: 'We waited ___ the train to arrive.', answers: ['for'], explanation: 'Cấu trúc “wait for + danh từ + to + động từ” nghĩa là đợi việc gì xảy ra.' }
            ],
            [
                { tokens: ['How', 'often', 'do', 'you', 'go', 'to the gym?'], explanation: 'Câu hỏi tần suất mở đầu bằng “How often”, rồi đến “do + you + go”.' },
                { tokens: ['The new café', 'is', 'more expensive', 'than', 'the old one.'], explanation: 'So sánh hơn với “expensive” dùng cấu trúc “more expensive than”.' },
                { tokens: ['Jack', 'is', 'waiting', 'for', 'his mother.'], explanation: 'Hiện tại tiếp diễn dùng “is waiting”, theo sau là “for” và người đang được chờ.' },
                { tokens: ['My little sister', 'doesn’t', 'like', 'getting up', 'early.'], explanation: 'Sau “doesn’t” dùng “like” nguyên mẫu. “Early” bổ nghĩa cho “getting up”.' },
                { tokens: ['Could', 'you', 'open', 'the window', 'for me?'], explanation: 'Lời nhờ lịch sự dùng “Could you + động từ nguyên mẫu”.' }
            ]
        ]
    },
    {
        title: 'Đề 08',
        description: 'Ôn cách diễn đạt hằng ngày qua hội chợ ở trường và một cửa hàng nhạc cụ.',
        format: 'cfl',
        passages: {
            2: {
                title: 'Market Day at College',
                paragraphs: [
                    'Every autumn our college holds a small market. Students sell things they have made, and the money goes to a local charity. This year my classmates and I decided to make bags from old shirts. My aunt showed us how to use her sewing machine. It looked difficult at first, but it became (1) ___ after I made two bags.',
                    'On market day we arrived before eight to set up our table. The first visitors came at nine. One man wanted three bags, but he had forgotten his wallet. He asked us to (2) ___ the bags until his daughter came back with some money. We put them in a box behind the table so nobody else would buy them.',
                    'At lunchtime I was (3) ___, so I bought some soup from another group. I saw a friend from my English class selling cookies. By three o’clock all our bags were (4) ___. My classmates were surprised that so many people had bought them. I was proud of what we did and I would like to take (5) ___ in the market again next year.'
                ],
                words: ['easier', 'keep', 'hungry', 'gone', 'part', 'sell', 'forgotten']
            },
            3: {
                title: 'A Job in a Music Shop',
                paragraphs: [
                    'My name is Sam. I work in a small music shop in the town centre. I started there two years ago, when I finished school. My older brother plays in a band, and he told me the shop needed someone to help at weekends. At first I only worked on Sundays. Now I work four days a week.',
                    'In the morning I clean the shelves and check our orders. We sell guitars, drums and small keyboards. Some customers know exactly what they want. Other people come in because they are thinking about learning to play, so I ask what kind of music they like and show them two or three instruments.',
                    'Customers can try instruments in the shop. We ask them to use headphones when they try a keyboard. The drums are louder, so people can only try them in the small practice room at the back. A member of staff needs to be in the room with them.',
                    'We also repair old instruments. I can change guitar strings, but I do not repair instruments with electrical problems. Those go to a technician in another town. She collects them on Wednesday mornings and usually brings them back the following week.',
                    'I have learned a lot at the shop. Last winter a colleague taught me to play a few simple songs on the guitar. I practise at home in the evening. I still find it difficult to play in front of other people, but I am enjoying the lessons.'
                ]
            }
        },
        sections: [
            [
                { prompt: 'Why ___ the meeting early yesterday?', options: ['did you leave', 'you left', 'do you leave', 'did you left'], explanation: 'Câu hỏi quá khứ đơn dùng “did + chủ ngữ + leave” với “leave” ở dạng nguyên mẫu.' },
                { prompt: 'Dad ___ two cups of coffee every morning.', options: ['usually drinks', 'drinks usually', 'usually drink', 'is usually drink'], explanation: '“Usually” đứng trước động từ thường. Chủ ngữ ngôi thứ ba số ít dùng “drinks”.' },
                { prompt: 'There ___ twenty people in the room when I arrived.', options: ['were', 'was', 'is', 'be'], explanation: 'Sự việc diễn ra trong quá khứ, và “twenty people” là số nhiều, nên dùng “were”.' },
                { prompt: 'A taxi is usually ___ than a bus.', options: ['more expensive', 'most expensive', 'expensiver', 'as expensive'], explanation: '“Expensive” là tính từ dài, nên so sánh hơn dùng “more expensive than”.' },
                { prompt: 'Nico speaks English, but he ___ French.', options: ['doesn’t speak', 'don’t speak', 'doesn’t speaks', 'not speaks'], explanation: 'Với “he”, câu phủ định hiện tại đơn dùng “doesn’t” và động từ nguyên mẫu “speak”.' },
                { prompt: 'Emma plans ___ her grandparents this weekend.', options: ['to visit', 'visits', 'visited', 'visit'], explanation: 'Sau “plan” dùng “to + động từ nguyên mẫu” để nói về dự định.' },
                { prompt: 'How ___ sugar do you put in your tea?', options: ['much', 'many', 'often', 'long'], explanation: '“Sugar” là danh từ không đếm được nên dùng “how much” để hỏi lượng.' },
                { prompt: 'Be quiet, please. The students ___ a test right now.', options: ['are taking', 'is taking', 'take', 'took'], explanation: '“Right now” chỉ việc đang diễn ra. Chủ ngữ số nhiều “the students” dùng “are taking”.' },
                { prompt: 'Out of all the students in my group, Huy is the ___.', options: ['youngest', 'younger', 'most young', 'more young'], explanation: 'So sánh nhất của tính từ ngắn “young” là “the youngest”.' },
                { prompt: 'At the weekend I like ___ books in the park.', options: ['reading', 'read', 'reads', 'to reading'], explanation: '“Like” có thể đi với dạng “-ing”. Trong các lựa chọn, “reading” là dạng đúng.' }
            ],
            [
                { prompt: 'I forgot my pen. Could you ___ me one for this lesson?', options: ['lend', 'borrow', 'find out', 'save up'], explanation: '“Lend someone something” nghĩa là cho ai mượn món đồ nào đó.' },
                { prompt: 'Our train leaves from ___ 3 at 9:10.', options: ['platform', 'corner', 'shelf', 'stairs'], explanation: '“Platform 3” là sân ga hoặc ke số 3 nơi hành khách lên tàu.' },
                { prompt: 'I missed breakfast and lunch, so I feel really ___.', options: ['hungry', 'thirsty', 'bored', 'warm'], explanation: 'Bỏ bữa sáng và bữa trưa khiến người nói thấy đói, tức “hungry”.' },
                { prompt: 'I listen to English podcasts to ___ my listening skills.', options: ['improve', 'collect', 'repair', 'lend'], explanation: '“Improve your skills” là nâng cao kỹ năng.' },
                { prompt: 'Don’t worry if you ___ a mistake. You can try again.', options: ['make', 'do', 'take', 'keep'], explanation: 'Cụm đúng là “make a mistake”, nghĩa là mắc lỗi.' },
                { prompt: 'Use this plastic ___ to open your hotel room.', options: ['key card', 'bank card', 'bus ticket', 'notebook'], explanation: '“Key card” là thẻ khóa dùng để mở cửa phòng khách sạn.' },
                { prompt: 'I need a bigger ___. My clothes won’t all fit in this one.', options: ['suitcase', 'mirror', 'wallet', 'brush'], explanation: '“Suitcase” là vali đựng quần áo và hành lý.' },
                { prompt: 'This road is busy. It is ___ to cross at the lights.', options: ['safer', 'heavier', 'noisier', 'angrier'], explanation: '“Safer” nghĩa là an toàn hơn, ở đây là sang đường tại chỗ có đèn tín hiệu.' },
                { prompt: 'Please wear your name ___ so visitors know who you are.', options: ['badge', 'bottle', 'belt', 'bag'], explanation: '“Name badge” là thẻ tên đeo trên người để người khác dễ nhận ra.' },
                { prompt: 'The restaurant is full tonight. We should ___ a table for tomorrow instead.', options: ['book', 'fix', 'clean', 'move'], explanation: '“Book a table” nghĩa là đặt bàn trước ở nhà hàng.' }
            ],
            [
                { answer: 'easier', explanation: 'Từ “difficult” và việc đã tập làm hai chiếc túi cho thấy công việc trở nên dễ hơn.' },
                { answer: 'keep', explanation: 'Khách nhờ người bán giữ túi đến khi con gái mang tiền quay lại. “Keep” diễn tả hành động đó.' },
                { answer: 'hungry', explanation: 'Người kể mua súp lúc ăn trưa vì cảm thấy đói.' },
                { answer: 'gone', explanation: '“All our bags were gone” cho biết toàn bộ túi đã bán hết, phù hợp với câu sau.' },
                { answer: 'part', explanation: '“Take part in” là cụm cố định có nghĩa tham gia vào một hoạt động.' }
            ],
            [
                { prompt: 'Sam’s older brother told him about the job.', options: ['True', 'False'], explanation: 'Anh trai cho Sam biết cửa hàng đang cần người hỗ trợ cuối tuần.' },
                { prompt: 'Sam has worked four days a week since his first week at the shop.', options: ['False', 'True'], explanation: 'Ban đầu Sam chỉ làm ngày Chủ nhật. Hiện tại anh mới làm bốn ngày mỗi tuần.' },
                { prompt: 'Customers can try the drums anywhere in the shop.', options: ['False', 'True'], explanation: 'Khách chỉ được thử trống trong phòng tập nhỏ phía sau.' },
                { prompt: 'The technician works in another town.', options: ['True', 'False'], explanation: 'Bài đọc nêu nhạc cụ gặp lỗi điện được chuyển đến kỹ thuật viên ở thị trấn khác.' },
                { prompt: 'Sam feels comfortable playing in front of other people.', options: ['False', 'True'], explanation: 'Sam vẫn thấy khó chơi nhạc trước mặt người khác.' }
            ],
            [
                { prompt: 'This bag belongs ___ my sister.', answers: ['to'], explanation: 'Dùng “belong to” để nói một vật thuộc về ai.' },
                { prompt: 'The red line is longer ___ the blue line.', answers: ['than'], explanation: 'Sau tính từ so sánh hơn “longer”, dùng “than” trước đối tượng đối chiếu.' },
                { prompt: 'My brother is good ___ drawing maps.', answers: ['at'], explanation: 'Cụm “good at” diễn tả khả năng làm tốt việc gì.' },
                { prompt: 'I am fifteen, and my brother is the same age ___ me.', answers: ['as'], explanation: 'Cấu trúc “the same age as” diễn tả hai người bằng tuổi nhau.' },
                { prompt: 'Turn the light ___ before you leave so we don’t waste electricity.', answers: ['off'], explanation: '“Turn the light off” là tắt đèn, phù hợp với mục đích tiết kiệm điện.' }
            ],
            [
                { tokens: ['Does', 'your cousin', 'live', 'near', 'the station?'], explanation: 'Câu hỏi hiện tại đơn với “your cousin” mở đầu bằng “Does”, theo sau là chủ ngữ và “live”.' },
                { tokens: ['There', 'are', 'two empty seats', 'near', 'the door.'], explanation: '“There are” đi với danh từ số nhiều. “Near the door” cho biết vị trí.' },
                { tokens: ['My parents', 'have', 'never', 'been', 'to Japan.'], explanation: 'Trong hiện tại hoàn thành, “never” đứng giữa “have” và phân từ “been”.' },
                { tokens: ['Lucy', 'went', 'to the shop', 'to buy', 'some bread.'], explanation: 'Cụm “to buy some bread” cho biết mục đích Lucy đến cửa hàng.' },
                { tokens: ['My room', 'is', 'not as', 'large', 'as', 'yours.'], explanation: 'So sánh không bằng dùng “not as + tính từ + as”. “Yours” thay cho “your room”.' }
            ]
        ]
    },
    {
        title: 'Đề 09',
        description: 'Buổi chụp ảnh đêm trong trường và quán cà phê dạy sửa xe đạp.',
        format: 'cfl',
        passages: {
            2: {
                title: 'The Clock Tower Photo',
                paragraphs: [
                    'Last Friday I went on a night walk with the college photography club. I usually take photos with my phone, so I was excited to hear that I could (1) ___ a camera from the club for the evening. I just had to give it back before I went home.',
                    'We met outside the library at seven. It was already (2) ___, and the lights in the clock tower were on. In my first photo, each light looked like a long yellow line. Our group leader explained that I had moved the camera. She showed me how to hold it (3) ___ by resting my elbows on a low wall.',
                    'It had rained that afternoon. On the way back, I noticed a pool of water on the (4) ___ near my feet. I could see the whole tower in it! I took a picture of the water just as a leaf fell into it. The next day I showed the photo to my brother. He wanted to (5) ___ why there was a giant leaf in the sky.'
                ],
                words: ['still', 'lend', 'ground', 'know', 'dark', 'borrow', 'bright']
            },
            3: {
                title: 'The Bicycle Repair Café',
                paragraphs: [
                    'Once a month, on the first Sunday, the tables at the Hill Street Café look a little different. There are boxes of tools next to the cups of coffee. This is the day when people from our neighbourhood bring in their bicycles and learn to repair them.',
                    'The café used to hold these events in the garden. One wet morning, everyone had to run inside with their bikes. The owner decided to move the repair sessions into the big room upstairs. We use that room even in summer now.',
                    'I’m An, one of six volunteers. When people arrive, I give them a number. They can have a drink while they wait. When I call their number, they come over with their bike. We show them what to do and let them try it themselves. They must stay with their bikes until the work is done.',
                    'It costs nothing to use our tools or get help. People only pay for new parts. We also have a box of used parts that anyone can take for free. Last month a boy found a red bell in the box. He rang it all the way down the street.',
                    'In June, we started a short class for children. They learn to put air in their tyres and check their brakes. The class starts at ten and finishes at half past ten. Parents often stay to watch, and a few take notes too.'
                ]
            }
        },
        sections: [
            [
                { prompt: '“How ___ do the buses run after nine?” “Every half hour.”', options: ['often', 'long', 'far', 'much'], explanation: '“Every half hour” nghĩa là cứ nửa tiếng có một chuyến. Để hỏi tần suất, dùng “How often”.' },
                { prompt: 'My first class on Mondays ___ at seven and ends at eight.', options: ['starts', 'start', 'starting', 'is start'], explanation: 'Lịch học cố định dùng hiện tại đơn. Chủ ngữ là “my first class” số ít nên cả “starts” và “ends” đều thêm “-s”.' },
                { prompt: 'This pen is out of ink. Have you got ___ one?', options: ['another', 'other', 'others', 'an other'], explanation: '“Another one” chỉ một chiếc bút khác. “Another” được viết liền và đi với danh từ đếm được số ít.' },
                { prompt: '“Why are you whispering?” “My roommate ___ in the next room.”', options: ['is sleeping', 'sleep', 'slept', 'are sleeping'], explanation: 'Người nói đang thì thầm vì bạn cùng phòng đang ngủ. Hiện tại tiếp diễn với “my roommate” dùng “is sleeping”.' },
                { prompt: 'I found a blue jacket on this chair. Is it ___, Ben?', options: ['yours', 'your', 'you', 'yourself'], explanation: '“Yours” đứng một mình và thay cho “your jacket”. Nếu dùng “your”, cần có danh từ theo sau.' },
                { prompt: 'When the lights went out last night, we ___ cards in the kitchen.', options: ['were playing', 'are playing', 'have played', 'was playing'], explanation: 'Lúc mất điện, cả nhóm đang chơi bài. Hành động đang diễn ra trong quá khứ với “we” dùng “were playing”.' },
                { prompt: 'Of all the pictures in the exhibition, this one is the ___.', options: ['best', 'better', 'good', 'most good'], explanation: 'Cụm “of all the pictures” cho biết ta so sánh một bức với cả nhóm. Dạng so sánh nhất của “good” là “best”.' },
                { prompt: 'My flatmate doesn’t mind ___ the dishes if I cook.', options: ['washing', 'wash', 'to wash', 'washed'], explanation: '“Don’t mind” hoặc “doesn’t mind” đi với động từ thêm “-ing”. Ở đây người bạn không ngại rửa bát.' },
                { prompt: 'This box is too heavy for one person ___ alone.', options: ['to carry', 'carrying', 'carries', 'carry'], explanation: 'Mẫu “too + tính từ + for someone + to do something” diễn tả việc vượt quá khả năng của ai đó. Chiếc hộp nặng đến mức một người không thể tự bê.' },
                { prompt: 'We’ve lived in this flat ___ we started college.', options: ['since', 'for', 'during', 'from'], explanation: '“Since” đứng trước mốc bắt đầu, ở đây là lúc vào đại học. “For” đi với một khoảng thời gian như “two years”.' }
            ],
            [
                { prompt: 'My hands shook as I took the photo. The faces in it are too ___ to recognise.', options: ['blurred', 'sharp', 'pale', 'serious'], explanation: '“Blurred” nghĩa là mờ, không rõ nét. Tay người chụp bị rung nên khó nhận ra các khuôn mặt trong ảnh.' },
                { prompt: 'Could you ___ me to bring my student card tomorrow? I’m afraid I’ll forget.', options: ['remind', 'remember', 'allow', 'invite'], explanation: '“Remind someone to do something” là nhắc ai làm gì. “Remember to do something” là tự nhớ làm việc đó.' },
                { prompt: 'The bus ___ has gone up. I now pay £2 instead of £1.50 for each trip.', options: ['fare', 'route', 'speed', 'number'], explanation: '“Bus fare” là tiền vé xe buýt. Mỗi chuyến giờ tốn 2 bảng thay vì 1,50 bảng.' },
                { prompt: 'We need your signature. Please ___ your name at the bottom of the form.', options: ['sign', 'spell', 'underline', 'repeat'], explanation: '“Signature” là chữ ký. “Sign your name” nghĩa là ký tên.' },
                { prompt: 'The tyres on my bike need more air. Can I borrow your ___?', options: ['pump', 'bell', 'lock', 'helmet'], explanation: '“Pump” ở đây là cái bơm. Người nói cần bơm thêm hơi vào lốp xe đạp.' },
                { prompt: 'If you don’t know what a word means, you can ___ the word in a dictionary.', options: ['look up', 'cross out', 'leave out', 'give up'], explanation: '“Look up a word” là tra một từ để biết nghĩa. Nếu thay “the word” bằng “it”, ta nói “look it up”.' },
                { prompt: 'I could hardly hear the lecturer because of the ___ from the building work outside.', options: ['noise', 'dust', 'heat', 'smell'], explanation: '“Noise” là tiếng ồn. Cụm “could hardly hear” cho biết sinh viên gần như không nghe được giảng viên nói.' },
                { prompt: 'These shoes are too ___. They squeeze my toes even when I loosen the laces.', options: ['tight', 'loose', 'soft', 'wide'], explanation: '“Tight” nghĩa là chật. Dù đã nới dây giày, người nói vẫn bị bó các ngón chân.' },
                { prompt: 'We decided to ___ the bill equally, so we each paid half.', options: ['split', 'check', 'print', 'sign'], explanation: '“Split the bill equally” là chia đều tiền thanh toán. Ở đây mỗi người trả một nửa.' },
                { prompt: 'At school I keep my books and bag in a metal ___. Only I have the key to its door.', options: ['locker', 'tray', 'shelf', 'basket'], explanation: '“Locker” là tủ cá nhân có khóa, thường dùng ở trường để cất sách vở và cặp.' }
            ],
            [
                { answer: 'borrow', explanation: 'Người kể mượn máy ảnh của câu lạc bộ rồi trả lại trước khi về. Người đi mượn dùng “borrow”, còn người cho mượn dùng “lend”.' },
                { answer: 'dark', explanation: 'Nhóm gặp nhau vào buổi tối, khi đèn trên tháp đồng hồ đã bật. “It was already dark” nghĩa là trời đã tối.' },
                { answer: 'still', explanation: 'Máy bị rung khiến ánh đèn trong ảnh kéo thành vệt dài. “Hold it still” nghĩa là giữ yên máy ảnh.' },
                { answer: 'ground', explanation: 'Cụm “near my feet” cho biết vũng nước ở ngay dưới chân người kể. “On the ground” nghĩa là trên mặt đất.' },
                { answer: 'know', explanation: '“Wanted to know why” nghĩa là muốn biết vì sao. Nhìn ảnh, người xem thắc mắc tại sao lại có một chiếc lá khổng lồ trên trời.' }
            ],
            [
                { prompt: 'The café holds a bicycle repair session every Sunday.', options: ['False', 'True'], explanation: 'Buổi sửa xe chỉ diễn ra vào Chủ nhật đầu tiên của mỗi tháng.' },
                { prompt: 'The repair sessions take place indoors in summer.', options: ['True', 'False'], explanation: 'Sau lần gặp mưa, quán chuyển các buổi sửa xe lên phòng lớn ở tầng trên và dùng phòng đó cả vào mùa hè.' },
                { prompt: 'Visitors can leave their bikes with the volunteers and come back later to collect them.', options: ['False', 'True'], explanation: 'Khách ở lại đến khi sửa xong và tự thực hành theo hướng dẫn của tình nguyện viên.' },
                { prompt: 'A visitor who needs a bell can take a used one from the box without paying.', options: ['True', 'False'], explanation: 'Mọi người có thể lấy miễn phí phụ tùng đã qua sử dụng trong hộp. Cậu bé trong bài đã tìm thấy một chiếc chuông đỏ ở đó.' },
                { prompt: 'The children’s class lasts thirty minutes.', options: ['True', 'False'], explanation: 'Lớp bắt đầu lúc 10 giờ và kết thúc lúc 10 giờ 30, nên kéo dài nửa tiếng.' }
            ],
            [
                { prompt: '“___ umbrella is this?” “It’s Minh’s.”', answers: ['whose'], explanation: 'Câu trả lời “It’s Minh’s” cho biết chủ sở hữu. Dùng “Whose + danh từ” để hỏi vật đó của ai.' },
                { prompt: 'The station is close enough to reach on ___. We can walk there in five minutes.', answers: ['foot'], explanation: '“On foot” nghĩa là đi bộ. Trong cụm này, “foot” luôn ở dạng số ít.' },
                { prompt: 'Only three ___ the twenty students in my class wear glasses.', answers: ['of'], explanation: '“Three of the twenty students” nghĩa là ba trong số hai mươi sinh viên. Dùng “of” khi lấy một phần của nhóm đã xác định.' },
                { prompt: 'This is the first time I’ve ever ___ (ride) an electric bike.', answers: ['ridden'], explanation: '“I’ve” là “I have”. Thì hiện tại hoàn thành cần quá khứ phân từ của “ride”, tức “ridden”. Dạng quá khứ đơn là “rode”.' },
                { prompt: 'These are my keys. Where ___ yours? I can help you look for them.', answers: ['are'], explanation: '“Yours” ở đây thay cho “your keys”. Vì “keys” là số nhiều nên câu hỏi vị trí ở hiện tại dùng “Where are…?”.' }
            ],
            [
                { tokens: ['How', 'much', 'did', 'you', 'pay', 'for', 'that camera?'], explanation: 'Để hỏi số tiền đã trả, dùng “How much did you pay for…?”. Sau “did”, động từ “pay” giữ nguyên mẫu.' },
                { tokens: ['The girl', 'in', 'the red coat', 'is', 'my cousin.'], explanation: 'Cụm “in the red coat” bổ nghĩa cho “the girl”. Toàn bộ “The girl in the red coat” là chủ ngữ số ít của “is”.' },
                { tokens: ['We', 'missed', 'the bus', 'because', 'we left', 'home late.'], explanation: 'Vế đầu nêu kết quả là lỡ xe. Sau “because” là mệnh đề giải thích nguyên nhân “we left home late”.' },
                { tokens: ['Can', 'we', 'invite', 'Mai', 'and', 'Nam', 'to dinner?'], answers: ['Can we invite Nam and Mai to dinner?'], explanation: 'Sau “Can we” dùng động từ nguyên mẫu “invite”. Hai tên nối bằng “and” có thể đổi chỗ cho nhau.' },
                { tokens: ['There', 'isn’t', 'enough', 'space', 'for', 'another desk.'], answers: ['There isn’t space enough for another desk.'], explanation: '“Space” mang nghĩa chỗ trống nên không đếm được và đi với “isn’t”. Cách nói thông dụng là “enough space”. “Space enough” cũng đúng nhưng ít gặp hơn.' }
            ]
        ]
    },
    {
        title: 'Đề 10',
        description: 'Một món quà sinh nhật ở lớp làm gốm và chuyến phà đi học từ đảo Pine.',
        format: 'cfl',
        passages: {
            2: {
                title: 'A Birthday Surprise at the Pottery Studio',
                paragraphs: [
                    'For my birthday, my sister Mai took me to a pottery class. At the door, our teacher, Ms Lee, gave me a long blue (1) ___ to wear over my clothes. By the end of the lesson, it was covered in little bits of clay. I was glad I had put it on!',
                    'Mai and I each wanted to make a bowl. My piece of clay was so hard that I could hardly change its shape. I added a little water and worked the clay with my hands until it was (2) ___ enough to bend. Then the teacher showed me how to (3) ___ my thumb into the centre to make a hole.',
                    'We made two small bowls and wrote our names on the (4) ___ of each one. You have to turn the bowls over to see the names. The teacher kept our work for two weeks to dry it and bake it in a special oven. When we went back to (5) ___ our bowls, we discovered that we had both made a food bowl for the same cat!'
                ],
                words: ['collect', 'rim', 'press', 'apron', 'bottom', 'pull', 'soft']
            },
            3: {
                title: 'The Ferry to Pine Island',
                paragraphs: [
                    'About eighty people live on Pine Island. There is a small shop and a primary school, but the nearest secondary school is across the water in the town of Bellport. My brother and I travel there by ferry on school days. We know most of the other passengers by name.',
                    'Our ferry leaves the island at a quarter past seven. The journey takes twenty minutes, and then we walk to school. The first lesson begins at eight. If the weather is good, we sometimes stop at the bakery on the way.',
                    'On Saturday mornings the ferry is full of visitors coming from Bellport. Many bring bicycles to explore the island. A passenger ticket includes space for one bicycle, but there is only room for six bikes on each trip. Anyone bringing a bike must phone the ferry office the day before to book a space.',
                    'The ferry also brings things that people on the island have ordered. Last week my mother bought a chair online. The captain left it at the island shop, where we collect all our large parcels. Mum and I carried it home together after school.',
                    'In summer there is an extra ferry from the island to Bellport at nine in the evening. It gives visitors time to have dinner on the island. My aunt runs a little restaurant near the water and always keeps a copy of the ferry timetable by the door.'
                ]
            }
        },
        sections: [
            [
                { prompt: '“What ___ at the craft market yesterday?” “A pair of earrings.”', options: ['did you buy', 'you bought', 'did you bought', 'do you buy'], explanation: '“Yesterday” cho biết việc mua đã diễn ra trong quá khứ. Câu hỏi dùng “did + you + buy”, với “buy” ở dạng nguyên mẫu.' },
                { prompt: 'Our teacher ___ us homework on Fridays. We usually have the weekend free.', options: ['hardly ever gives', 'gives hardly ever', 'hardly ever give', 'is hardly ever give'], explanation: '“Hardly ever” nghĩa là hầu như không bao giờ và thường đứng trước động từ thường. Chủ ngữ “our teacher” là số ít nên dùng “gives”.' },
                { prompt: 'I have ___ free time before my next class, so we can get a coffee.', options: ['a little', 'a few', 'many', 'several'], explanation: '“Free time” là danh từ không đếm được. “A little free time” nghĩa là một chút thời gian rảnh, đủ để đi uống cà phê.' },
                { prompt: 'The market is usually ___ on Saturdays than on Mondays.', options: ['busier', 'busiest', 'busy', 'more busier'], explanation: '“Than” cho biết cần so sánh hơn. Với “busy”, đổi “y” thành “i” rồi thêm “-er” để được “busier”. Không thêm “more” trước “busier”.' },
                { prompt: 'Look at those black clouds! It ___ rain.', options: ['is going to', 'going to', 'is going', 'goes to'], explanation: 'Khi dự đoán dựa vào dấu hiệu trước mắt như mây đen, ta dùng “be going to + động từ”. Với “it”, động từ “be” là “is”.' },
                { prompt: 'The sports centre opens ___ a quarter past six every morning.', options: ['at', 'on', 'in', 'to'], explanation: '“A quarter past six” là 6 giờ 15 phút. Để nói giờ mở cửa cụ thể, ta dùng giới từ “at”.' },
                { prompt: 'My aunt taught ___ how to make a bowl out of clay.', options: ['me', 'I', 'my', 'mine'], explanation: 'Trong mẫu “teach someone how to do something”, người học là tân ngữ của “teach”. Đại từ tân ngữ tương ứng với “I” là “me”.' },
                { prompt: 'You ___ bring a towel. The hotel provides one for each guest.', options: ['don’t have to', 'must', 'have to', 'mustn’t'], explanation: 'Khách sạn đã chuẩn bị khăn nên khách không cần mang theo. “Don’t have to” diễn tả điều không bắt buộc, còn “mustn’t” là bị cấm.' },
                { prompt: 'We stopped at a roadside café ___ something to eat.', options: ['to get', 'get', 'got', 'to getting'], explanation: '“To get something to eat” trả lời cho câu hỏi vì sao nhóm dừng lại. Dùng “to + động từ nguyên mẫu” để chỉ mục đích.' },
                { prompt: 'The woman ___ runs the island shop is my neighbour.', options: ['who', 'which', 'where', 'whose'], explanation: '“Who” thay cho “the woman” và làm chủ ngữ của “runs”. “Whose” chỉ sự sở hữu và cần danh từ theo sau trong cấu trúc này.' }
            ],
            [
                { prompt: 'The label on the box says “___” because the cups inside can break easily.', options: ['Fragile', 'Frozen', 'Empty', 'Heavy'], explanation: '“Fragile” nghĩa là dễ vỡ. Nhãn này nhắc người vận chuyển nhẹ tay với hộp đựng cốc.' },
                { prompt: 'I gave the cashier £10 for a £7 notebook. She gave me £3 in ___.', options: ['change', 'rent', 'tax', 'tips'], explanation: '“Change” ở đây là tiền thối lại. Đưa 10 bảng để mua quyển vở giá 7 bảng thì được trả lại 3 bảng.' },
                { prompt: 'The ___ blew his whistle and showed one of the players a yellow card.', options: ['referee', 'coach', 'captain', 'goalkeeper'], explanation: '“Referee” là trọng tài, người có quyền thổi còi và rút thẻ phạt cầu thủ.' },
                { prompt: 'I used to buy lunch every day. Now I bring food from home to ___ money.', options: ['save', 'earn', 'spend', 'raise'], explanation: '“Save money” là tiết kiệm tiền. Mang cơm từ nhà giúp người nói bớt chi tiền mua bữa trưa.' },
                { prompt: 'The water is very ___ here. It only comes up to my knees.', options: ['shallow', 'deep', 'clear', 'warm'], explanation: '“Shallow” nghĩa là nông, cạn. Mực nước chỉ đến đầu gối cho biết độ sâu của nước.' },
                { prompt: 'Please ___ your essays by Friday. You can email them to me or leave them on my desk.', options: ['hand in', 'read out', 'look up', 'give up'], explanation: '“Hand in” nghĩa là nộp bài. Giảng viên cho phép sinh viên gửi bài qua email hoặc để trên bàn.' },
                { prompt: 'The teacher asked us to work in ___, so each student found one partner.', options: ['pairs', 'rows', 'shifts', 'circles'], explanation: '“Work in pairs” là làm việc theo cặp. Mỗi sinh viên tìm một bạn để cùng làm bài.' },
                { prompt: 'I know how long the table is. Could you measure its ___ from one side to the other?', options: ['width', 'height', 'weight', 'length'], explanation: '“Width” là chiều rộng, đo từ bên này sang bên kia. Người hỏi đã biết chiều dài, tức “length”.' },
                { prompt: 'The ferry was ___ by half an hour. It left at 9:30 instead of 9:00.', options: ['delayed', 'cancelled', 'repaired', 'replaced'], explanation: '“Be delayed by half an hour” nghĩa là bị trễ nửa tiếng. Phà vẫn khởi hành nên “cancelled” (bị hủy) không phù hợp.' },
                { prompt: 'The actors will practise the whole play in costume at the final ___ before opening night.', options: ['rehearsal', 'interview', 'concert', 'lecture'], explanation: '“Rehearsal” là buổi tập dượt. Các diễn viên mặc trang phục biểu diễn để tập cả vở lần cuối trước đêm công diễn.' }
            ],
            [
                { answer: 'apron', explanation: '“Apron” là tạp dề. Người kể mặc nó bên ngoài để đất sét không dính vào quần áo.' },
                { answer: 'soft', explanation: 'Ban đầu đất sét rất cứng. Sau khi thêm nước và nhào, đất đã “soft enough to bend”, tức là đủ mềm để uốn.' },
                { answer: 'press', explanation: 'Để tạo lỗ, người kể ấn ngón tay cái vào giữa khối đất. “Press” là ấn, còn “pull” là kéo.' },
                { answer: 'bottom', explanation: 'Phải lật bát lên mới thấy tên, nên tên được viết ở đáy bát. “Bottom” nghĩa là phần đáy.' },
                { answer: 'collect', explanation: 'Cô giáo giữ bát trong hai tuần để hong khô và nung. Hai chị em quay lại để lấy bát về, tức là “collect our bowls”.' }
            ],
            [
                { prompt: 'The two children go to school in Bellport.', options: ['True', 'False'], explanation: 'Trường trung học gần nhất nằm ở Bellport. Cả hai đi phà đến đó vào những ngày đi học.' },
                { prompt: 'The morning ferry reaches Bellport at a quarter to eight.', options: ['False', 'True'], explanation: 'Phà rời đảo lúc 7 giờ 15 và đi mất 20 phút, nên đến nơi lúc 7 giờ 35. “A quarter to eight” là 7 giờ 45.' },
                { prompt: 'Passengers pay extra to take one bicycle on the ferry.', options: ['False', 'True'], explanation: 'Vé hành khách đã bao gồm chỗ cho một xe đạp. Khách cần đặt chỗ trước vì mỗi chuyến chỉ chở được sáu xe.' },
                { prompt: 'The writer helped carry a new chair home from the island shop.', options: ['True', 'False'], explanation: 'Thuyền trưởng để chiếc ghế ở cửa hàng trên đảo. Sau giờ học, người kể cùng mẹ khiêng ghế về nhà.' },
                { prompt: 'The extra summer ferry leaves Bellport at nine in the evening.', options: ['False', 'True'], explanation: 'Chuyến tăng cường lúc 9 giờ tối đi từ đảo Pine về Bellport. Nhận định đã đảo ngược chiều đi của phà.' }
            ],
            [
                { prompt: 'The lesson lasts one hour. It runs from nine ___ ten.', answers: ['to', 'until', 'till'], explanation: '“From nine to ten” nghĩa là từ chín giờ đến mười giờ. “Until” và “till” cũng có thể chỉ thời điểm kết thúc.' },
                { prompt: '“How ___ is your baby sister?” “She’s six months old.”', answers: ['old'], explanation: 'Dùng “How old” để hỏi tuổi. Em bé mới sáu tháng tuổi nên câu trả lời dùng “six months old”.' },
                { prompt: 'Yesterday I ___ (choose) a blue bowl for my sister.', answers: ['chose'], explanation: '“Yesterday” cho biết cần dùng thì quá khứ đơn. “Choose” là động từ bất quy tắc có dạng quá khứ là “chose”.' },
                { prompt: '“Did anyone go with the twins?” “No, they went all by ___.”', answers: ['themselves'], explanation: '“All by oneself” diễn tả việc tự làm một mình. Hai bạn đi mà không có ai đi cùng nên dùng đại từ phản thân của “they” là “themselves”.' },
                { prompt: 'You’ve got the tickets, ___ you?', answers: ['haven’t'], explanation: '“You’ve got” là “you have got”. Để hỏi xác nhận sau câu khẳng định, dùng trợ động từ phủ định “haven’t” rồi đến “you”.' }
            ],
            [
                { tokens: ['Which', 'of', 'these two bags', 'is', 'yours?'], explanation: '“Which of these two bags” hỏi chiếc nào trong hai chiếc túi. “Yours” thay cho “your bag”.' },
                { tokens: ['My brother', 'is', 'learning', 'how', 'to make', 'a kite.'], explanation: '“Is learning” diễn tả việc đang học. Sau “how” dùng “to make” để nói rõ cách làm diều.' },
                { tokens: ['I', 'would', 'like', 'a seat', 'by', 'the window.'], explanation: '“I would like” dùng để nêu mong muốn một cách lịch sự. Cụm “by the window” cho biết vị trí của ghế.' },
                { tokens: ['Why', 'don’t', 'we', 'take', 'the next', 'ferry?'], explanation: 'Mẫu “Why don’t we + động từ nguyên mẫu” dùng để rủ ai cùng làm gì. Ở đây người nói đề nghị đi chuyến phà kế tiếp.' },
                { tokens: ['It', 'takes', 'me', 'ten minutes', 'to walk', 'to school.'], explanation: 'Dùng “It takes + người + khoảng thời gian + to do something” để nói một người mất bao lâu để làm việc gì.' }
            ]
        ]
    }
];
