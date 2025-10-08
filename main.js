function isKiss( words ){
  //given string with no punc
  //return KISS OR Good work Joe
  //checking length
  // 
  
  let check = words.split(' ')
  
  let kiss = 'Keep It Simple Stupid'
  let good = 'Good work Joe!'
  
  let wordCount = check.every((x) => x.length <= check.length)
  
  return wordCount ? good : kiss
}