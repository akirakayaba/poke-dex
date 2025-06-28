async function getRES(link) {
  let res = await fetch(link);
  let info = await res.json();
  return info;
}

const getColors = async(File) => {
  let response = await fetch(File);
  if(!response.ok)throw new Error("was not able to find colors.json");

  let info = await response.json();
  return info;
};
