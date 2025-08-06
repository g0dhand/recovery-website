# Google Maps Integration Setup

## Overview

The meeting finder now includes an interactive Google Maps view that displays meeting locations with markers, info windows, and user controls.

## Features

✅ **Interactive Map Display**: Shows meetings as markers on a Google Map
✅ **Location Markers**: Custom styled markers for each meeting location  
✅ **Info Windows**: Click markers to see meeting details
✅ **User Controls**: Recenter map, toggle clustering
✅ **Responsive Design**: Works on mobile, tablet, and desktop
✅ **Error Handling**: Graceful fallbacks and retry mechanisms
✅ **Loading States**: Smooth loading experience

## Setup Instructions

### 1. Get Google Maps API Key (Free)

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing project
3. Enable the **Maps JavaScript API**
4. Go to **APIs & Services > Credentials**
5. Click **Create Credentials > API Key**
6. Copy your API key

### 2. Configure Environment Variables

Create or update your `.env` file:

```bash
VITE_GOOGLE_MAPS_API_KEY=your_api_key_here
```

### 3. Free Tier Limits

Google Maps JavaScript API includes:

- **28,000 map loads per month** (free)
- **100 requests per second**
- **Dynamic maps, markers, info windows**

This is typically enough for most websites. Monitor usage in Google Cloud Console.

## Current Implementation

### Component Location

`src/components/meeting-finder/MeetingResultsMap.vue`

### Features Implemented

- Dynamic marker generation based on meeting data
- Interactive info windows with meeting details
- User location recenter functionality
- Responsive design with mobile-friendly controls
- Error handling with retry functionality
- Loading states and transitions

### Demo Data

Currently uses generated coordinates for demonstration. In production, you would:

1. Geocode meeting addresses to get real coordinates
2. Store coordinates in your database
3. Use actual meeting location data

## Integration

The map view is already integrated into the meeting finder:

1. **View Toggle**: Users can switch between List, Grid, and Map views
2. **Meeting Selection**: Clicking markers opens meeting details
3. **Responsive Layout**: Map adapts to different screen sizes
4. **Data Binding**: Automatically updates when meeting filters change

## Future Enhancements

### Potential Additions

- **Marker Clustering**: Group nearby meetings (library available)
- **Directions Integration**: "Get Directions" buttons
- **Custom Map Styles**: Brand-specific map theming
- **Geolocation Search**: Find meetings near user's location
- **Distance Calculation**: Show distance to each meeting

### Advanced Features

- **Real-time Updates**: Live meeting status updates
- **Custom Markers**: Different icons for meeting types
- **Heat Maps**: Popular meeting location visualization
- **Street View Integration**: Virtual venue tours

## Troubleshooting

### Common Issues

**Map not loading:**

- Check API key is correctly set in `.env`
- Verify Maps JavaScript API is enabled
- Check browser console for errors

**Markers not appearing:**

- Ensure meeting data includes location information
- Check coordinate generation logic
- Verify map bounds are correctly set

**API key errors:**

- Regenerate API key if needed
- Check API key restrictions/referrers
- Monitor quota usage in Google Cloud Console

## Cost Management

### Staying Within Free Limits

- **Monitor Usage**: Check Google Cloud Console regularly
- **Optimize Loading**: Only load map when map view is active
- **Cache Results**: Store geocoded coordinates
- **Set Restrictions**: Limit API key to your domain

### Best Practices

- Load Google Maps API only when needed
- Use efficient marker management
- Implement proper error handling
- Provide fallback options (list view)

## Code Example

### Basic Usage

```vue
<MeetingResultsMap
  :meetings="filteredMeetings"
  :center="userLocation"
  @meeting-select="handleMeetingSelect"
/>
```

### With Custom Configuration

```vue
<MeetingResultsMap
  :meetings="meetings"
  :center="{ lat: 40.7128, lng: -74.006 }"
  :zoom="12"
  :api-key="customApiKey"
  @meeting-select="openMeetingDetails"
/>
```

## Testing

### Without API Key

The component shows helpful error messages with setup instructions when no API key is provided.

### Demo Mode

Currently generates random coordinates for demonstration purposes. Replace with real geocoding in production.

### Mobile Testing

Map controls and info windows are optimized for touch interactions on mobile devices.
