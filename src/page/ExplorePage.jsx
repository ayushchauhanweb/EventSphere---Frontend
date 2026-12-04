import { EventFilterBar } from "@/components/common/EventFilterBar";
import Skeleton from "@/components/common/Skeleton";
import EventCard from "@/components/events/eventsCard";
import { useEventFilters } from "@/hooks/useEventFilter";
import api from "@/lib/axios";
import { Calendar, MapPin, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";

export default function ExplorePage() {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isMoreLoading, setIsMoreLoading] = useState(false);
  const [pagination, setPagination] = useState({
    page: 1,
    total: 0,
    hasMore: false,
  });
  const activeRequestId = useRef(0);
  const { filters, apiQueryString, updateParams } = useEventFilters();
  const activeCity = filters.city;
  const activeCategory = filters.category;
  async function fetchEvents(page = 1, append = false) {
    const thisRequestId = ++activeRequestId.current;

    if (page === 1) {
      setIsLoading(true);
    } else {
      setIsMoreLoading(true);
    }

    let str = [`${apiQueryString()}`, `page=${page}`].filter(Boolean).join("&");

    try {
      const { data: events, pagination } = await api.get(`/api/events?${str}`);

      if (thisRequestId !== activeRequestId.current) {
        return;
      }

      if (append) {
        setEvents((prev) => [...prev, ...events]);
      } else {
        setEvents(events);
      }
      setPagination(pagination);
    } catch (error) {}

    setIsLoading(false);
    setIsMoreLoading(false);
  }

  useEffect(() => {
    fetchEvents(1, false);
  }, [filters]);

  const { ref: observerRef, inView } = useInView({
    threshold: 0.2,
  });

  useEffect(() => {
    if (inView && pagination.hasMore && !isLoading && !isMoreLoading) {
      let timer = setTimeout(() => {
        fetchEvents(pagination.page + 1, true);
      }, 200);

      return () => clearTimeout(timer);
    }
  }, [inView]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-20">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111] tracking-tight">
          Explore Curated Gatherings
        </h1>
        <p className="text-sm text-stone-600">
          Discover summits, masterclasses, acoustic shows, and retreats across
          India
        </p>
      </div>

      {/* Filter and Search Bar */}
      <EventFilterBar />

      {/* Results Header with Active Filter Tags */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-stone-500 pt-2 border-b border-[#EBE8DF] pb-3">
        <div className="flex items-center gap-2 flex-wrap">
          {events.length ? (
            <span>
              Showing{" "}
              <strong className="text-stone-800">{events.length}</strong> events
              of {pagination.total}
            </span>
          ) : (
            <span>
              Showing{" "}
              <strong className="text-stone-800">{events.length}</strong> events
            </span>
          )}

          {activeCity !== "All" && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-orange-50 text-[#C2410C] border border-orange-200">
              <MapPin className="w-3.5 h-3.5" />
              <span>City: {activeCity}</span>
              <X
                onClick={(e) => {
                  e.stopPropagation();
                  updateParams({ city: "" });
                }}
                className="hover:text-rose-700 ml-0.5 cursor-pointer w-3.5 h-3.5"
              />
            </span>
          )}

          {activeCategory && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-orange-50 text-[#C2410C] border border-orange-200">
              <span className="text-[#E65100]">🏷️</span>
              <span>Category: {activeCategory}</span>
              <X
                onClick={(e) => {
                  e.stopPropagation();
                  updateParams({ category: "" });
                }}
                className="hover:text-rose-700 ml-0.5 cursor-pointer w-3.5 h-3.5"
              />
            </span>
          )}

          {filters.startDate && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-orange-50 text-[#C2410C] border border-orange-200">
             <Calendar className="w-3.5 h-3.5"/>
              <span>Dates: {filters.startDate}</span>
              {filters.startDate !== filters.endDate
                ? `to ${filters.endDate}`
                : ""}
              <X
                onClick={(e) => {
                  e.stopPropagation();
                  updateParams({ startDate: "" , endDate: "" })
                }}
                className="hover:text-rose-700 ml-0.5 cursor-pointer w-3.5 h-3.5"
              />
            </span>
          )}
        </div>
      </div>

      {/* Events Grid */}
      <div className="space-y-10">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <Skeleton key={i} />
            ))}
          </div>
        ) : events.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#EBE8DF] p-12 text-center max-w-lg mx-auto space-y-4 shadow-subtle">
            <div className="w-14 h-14 bg-stone-100 rounded-2xl flex items-center justify-center mx-auto text-stone-400">
              <Search className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-base text-stone-900">
                No events matched your criteria
              </h3>
              <p className="text-xs text-stone-500">
                Try adjusting your search terms, changing the city filter, or
                broadening the date range.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {events.map((e) => (
              <EventCard key={e.id || e._id} event={e} />
            ))}
          </div>
        )}

        <div ref={observerRef} className="py-6 flex justify-center ">
          {pagination.hasMore && (
            <div className="flex items-center gap-2 text-xs text-stone-500">
              <span className="w-4 h-4 border-2 border-[#E65100] border-t-transparent rounded-full animate-spin" />
              <span>Unfolding more community gatherings...</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
