# State Management

> Server State
- Data from API fetching

> Client State
- Purely data from client side
- Local: try to use local before using `global state`
- Global

# React-Query
## Core concepts

> Queries
- Mỗi data được gắng một `unique key`
Mỗi data fetch từ server về, thì sẽ được gắng 1 cái key để quản lí

Fetch data từ phía server by using HTTP method [GET, POST]
Lấy data bên phía server trả về, và quản lí data này


> Mutations
- Modify query data (create/ update/ delete)

Thay đổi những thông tin, update data mới

> Query Invalidation
- Data lỗi thời rồi, bị cũ rồi

Ví dụ: 
1 danh sách todolist có 3 items
Dùng mutation để thêm 1 todo nữa, thì lúc này list phải có 4 items 
Query ban đầu 3 items bị outdated rồi 
Thì phải `query invalidation`, đi fetch data mới đi

- `Potentially trigger refetch`

# Important default

- staleTime: mặc định `0ms`, đây là thời gian mà khi mình fetch data từ API, sau khoản thời gian này, thì data đó được cho là outdated. Dữ liệu ít thay đổi, thì tăng `staleTime` này lên.

- gcTime: `Garbage Collected Time` mặc định là `5ms`, không có query nào `inactive queries` trỏ tới vùng data 

Ví dụ: 1 trang todolist, thì todolist này đang dùng một useQuery là todolist, ví dụ qua trang `b`, không còn dùng query đó nữa, và không có nơi nào sử dụng query todolist => data todolist đang ko có nơi nào sử dụng => gọi là `inactive query`. Thì nếu inactive trong vòng 5p, thì nó sẽ dọn dẹp data trên bộ nhớ.

- retry/ retryDelay: failed queries will auto retried

- refetchOnMount
- refetchOnWindowFocus
- refetchOnReconnect
- refetchInterval

> Smart Refresh: data còn fresh, chưa bị outdated, tái sử dụng, ko trigger một request mới. Nếu data bị stale, thì mới trigger API mới.