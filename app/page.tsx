import EventCard from '@/components/EventCard'
import ExploreButton from '@/components/ExploreButton'
import { events } from '@/lib/constans'

const page = () => {
  return (
    <section>
      <h1 className='text-center'>
        The hub for every dev <br /> event you cant miss.
      </h1>
      <p className='text-center mt-5'>
        Hackathon, Meetups, and Conferences, All in One
      </p>

      <ExploreButton />
      
      <div className='mt-20 space-y-7'>
        <h3>Featured Events</h3>

        <ul className='events'>
          {events.map((item) => (
            <EventCard {...item} key={item.title} />
          ))}
        </ul>
      </div>
   </section>
  )
}

export default page