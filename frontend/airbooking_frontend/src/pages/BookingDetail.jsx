import React from 'react'

function BookingDetail() {
    useEffect(() => { getBookingApi() }, [])

    const [booking, setBooking] = useState()

    let { id } = useParams()

    async function getBookingApi() {
        let response = await BookingDetail(id)

        if (response.status >= 200 && response.status < 300) {
            setBooking(response.data)

        }
    }
    return (
        <div>
            {booking&&(
            <div>
                <p>{booking.booking_reference}</p>
                <p>{booking.seats}</p>
                <p>{booking.total_price}</p>
                <p>{booking.payment_status}</p>
                <p>{booking.booking_status}</p>
                <p>{booking.flight}</p>
            </div>
            )}
                
        </div>
    )
}

export default BookingDetail