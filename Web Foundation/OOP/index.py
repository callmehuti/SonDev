room_type = int(input("Enter type of room 1 to 8 >> "))
nights = int(input("How long can you stay >> "))

normal_rate = 0.75
over_rate = 0.7

room_charge = 0
    
match nights:
  case 1:
    match room_type:
      case 1:
        room_charge = 1260000
      case 2:
        room_charge =  1550000
      case 3 | 4:
        room_charge = 1830000
      case 5 | 6:
        room_charge = 2120000
      case 7:
        room_charge = 2540000
      case 8:
        room_charge = 4800000
  case 2 | 3:
    match room_type:
      case 1:
        room_charge = 1260000 * nights * normal_rate
      case 2:
        room_charge = 1550000 * nights * normal_rate
      case 3 | 4:
        room_charge = 1830000 * nights * normal_rate
      case 5 | 6:
        room_charge = 2120000 * nights * normal_rate
      case 7:
        room_charge = 2540000 * nights * normal_rate
      case 8:
        room_charge = 4800000 * nights * normal_rate
  case _:
    match room_type:
      case 1:
        room_charge = 1260000 * nights * over_rate
      case 2:
        room_charge = 1550000 * nights * over_rate
      case 3 | 4:
        room_charge = 1830000 * nights * over_rate
      case 5 | 6:
        room_charge = 2120000 * nights * over_rate
      case 7:
        room_charge = 2540000 * nights * over_rate
      case 8:
        room_charge = 4800000 * nights * over_rate


print(f'Total bill: {room_charge:,.0f}')