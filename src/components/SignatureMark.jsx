// A still of the career signal wrapped into a circle, one spike per milestone.
const PATH = 'M12.0 5.4L12.5 5.4L13.0 5.5L13.5 5.5L14.1 5.2L14.9 4.6L16.0 3.8L16.8 3.6L17.1 4.5L17.0 5.8L16.8 6.8L16.9 7.4L17.2 7.9L17.5 8.3L17.7 8.7L17.9 9.1L18.2 9.6L18.5 10.0L19.1 10.4L20.4 10.7L22.1 11.2L23.0 12.0L22.1 12.8L20.4 13.3L19.1 13.6L18.5 14.0L18.2 14.4L17.9 14.9L17.7 15.3L17.5 15.7L17.2 16.1L16.9 16.6L16.8 17.2L17.0 18.3L17.3 19.7L17.0 20.7L16.1 20.4L14.9 19.5L14.1 18.8L13.5 18.6L13.0 18.5L12.5 18.6L12.0 18.6L11.5 18.6L11.0 18.6L10.5 18.6L9.8 19.0L8.8 20.2L7.4 21.6L6.2 22.0L6.0 20.8L6.5 18.9L7.0 17.4L7.0 16.6L6.8 16.1L6.5 15.7L6.3 15.3L6.1 14.9L5.8 14.4L5.6 14.0L5.0 13.6L3.8 13.2L2.3 12.7L1.5 12.0L2.3 11.3L3.8 10.8L5.0 10.4L5.6 10.0L5.8 9.6L6.1 9.1L6.3 8.7L6.5 8.3L6.8 7.9L7.1 7.4L7.1 6.8L6.9 5.6L6.6 4.1L6.9 3.2L7.9 3.4L9.0 4.4L9.9 5.2L10.5 5.4L11.0 5.5L11.5 5.4Z'

export default function SignatureMark() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={PATH} stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  )
}
