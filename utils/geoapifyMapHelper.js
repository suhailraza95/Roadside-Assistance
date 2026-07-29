const generateCustomerLocationMapUrl = (
  latitude,
  longitude
) => {
  const baseUrl =
    process.env.GEOAPIFY_STATIC_MAP_URL;

  const apiKey =
    process.env.GEOAPIFY_API_KEY;

  if (!baseUrl) {
    throw new Error(
      "Geoapify static map URL is missing"
    );
  }

  if (!apiKey) {
    throw new Error(
      "Geoapify API key is missing"
    );
  }

  // Do not put %23 here.
  // Use the normal # character.
  const marker =
    `lonlat:${longitude},${latitude};` +
    `type:material;` +
    `color:#ff3421;` +
    `size:48;` +
    `icon:location_on;` +
    `icontype:material`;

  const params = new URLSearchParams({
    style: "osm-bright",
    width: "600",
    height: "400",
    format: "jpeg",
    center:
      `lonlat:${longitude},${latitude}`,
    zoom: "16",
    marker,
    apiKey,
  });

  return `${baseUrl}?${params.toString()}`;
};

module.exports = {
  generateCustomerLocationMapUrl,
};