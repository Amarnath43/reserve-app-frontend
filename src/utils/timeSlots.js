import { format, parseISO } from 'date-fns';
export const getFilteredTimeSlots = (selectedDate) => {
  const allSlots = [
    '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM',
    '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', 
    '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM',
  ];

  const today = format(new Date(), 'yyyy-MM-dd');

  // If the selected date is not today, show all slots
  if (selectedDate !== today) {
    return allSlots;
  }

  // If it is today, filter out past slots
  const now = new Date();
  
  return allSlots.filter(slot => {
    // Create a date object for the slot today
    const [time, modifier] = slot.split(' ');
    let [hours, minutes] = time.split(':');
    
    if (hours === '12') hours = '00';
    if (modifier === 'PM') hours = parseInt(hours, 10) + 12;
    
    const slotDate = new Date();
    slotDate.setHours(hours, minutes, 0, 0);

    // Only return slots that are at least 30 minutes in the future
    const bufferTime = 30 * 60 * 1000; // 30 mins buffer
    return slotDate.getTime() > (now.getTime() + bufferTime);
  });
};