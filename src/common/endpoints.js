export const getEndpointUrls = (lanIp) => {
  const endpointUrl = `${window.location.origin}/api/push`;
  const networkEndpointUrl =
    lanIp && window.location.port
      ? `${window.location.protocol}//${lanIp}:${window.location.port}/api/push`
      : endpointUrl;

  return {
    endpointUrl,
    networkEndpointUrl,
  };
};
