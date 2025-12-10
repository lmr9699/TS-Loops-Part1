// import { square } from "../TS-ArrowFunctions/TASK-TS-ArrowFunctions/src/arrowFunctions";
/**
 * Solved task loops1.ts
 */
 const numbers: number[] = [10, 13, 20, 25, 38, 35, 40];{

 const newArray = numbers.filter(num => num >= 25);
 console.log(newArray);

 const newArray1 = numbers.filter(num => num % 5 === 0);
 console.log(newArray1);

 const squaredArray = numbers.map(num => num * num);
 console.log(squaredArray);

 const doubledArray = numbers.map(num => num * 2);
 console.log(doubledArray);

 const filteredAndSquared = numbers.filter(num => num >= 20).map(num => num * num)
 console.log(filteredAndSquared);

 const divisibleBy5Times3 = numbers.filter(num => num % 5 === 0).map(num => num * 3);
 console.log(divisibleBy5Times3);


 
 }

//*******************************************************
// Extra Super Bonus Challenge
/**
 * part4
 * task 1
 * 
 * logger(array)
 * \
 * Logs every element of a providee array.
 * Uses a Generic <T> to accept arrays of any type.
 */
 //old way
 function logger<T>(array: T[]): void {
    array.forEach((Element) => {
   console.log(Element);
   });
   }
   // /** moder ES6+ syntax **
 //   let logger = <T>(array: T[]): void => {
  
 //    for (const item of array) {
 //    console.log(item);
 //     };
 //     };
 //    logger(numbers);
  
    /**
     * task 2
     * toCelsius(temperatures)
     * 
     * Converts an array of Fahrenheit Temperatures to celsius.
     * @param fahrenheitTemps - An array of numbers representing Fahrenhiet
     * @returns An array of nimbers representing Celsius
     // */
     // this code will Return a decimals in real app we can shange it to string type of code;)
      const toCelsius = (fahrenheitTemps: number[]): number[] => {
      return fahrenheitTemps.map ((f) => {
      const conversion = (f - 32) * (5 / 9);
      return Number(conversion.toFixed(1)); //return Math.round(convesion) for un Decimals number
      });
     }
  
     // --- Usege Example ---
      
      let fahrenheitValues = [32, 68, 100, 90, 105, 110];
  
      const celsiusValues = toCelsius(fahrenheitValues)
      console.log(celsiusValues)
  
  
  
        /**
         * task 3
         * 
         * hottestDays(temperatures, threshold)
         * 
         * returns a list of Temperatures that strictly exceed the given threshold.
         * @param temperatures - the list of daily temperatures
         * @param threshold - the cutoff value
         * @returns an array of numbers higher than the threshold
         */ 

         const HottestDays = (temperatures: number[], threshold: number ): number[] => {
          return temperatures.filter((temp) => temp > threshold);
         };
  
         //             --- usege exaple --- 
  
         let weekTemps = [30, 32, 28, 35, 40, 29, 31];
         let cutoff = 31;
  
         const hotDays = HottestDays(weekTemps, cutoff);
  
         console.log(hotDays);
  
            /**
             * task 4
             * 1.Filters Temperatures exceeding the threshold (in Fahrenheit).
             * 2.converts those specific temperatures to celsius.
             * 3.Logs the result to the console.
             */
             const logHottestDays = (temperaturs: number[], threshold: number): void => {
  
             const hotFahrenheit = HottestDays(temperaturs, threshold);
  
             const hotCelsius = toCelsius(hotFahrenheit);
  
             logger(hotCelsius);
             }
             //           --- usege example ---
             //        input: Temps in Fahrenheit 
             
              let kuwTemps = [90, 105, 82, 110, 95];
              let heatTheshold = 100;
  
             logHottestDays(kuwTemps, heatTheshold);
  
  
                /**
                 * logHottestDays(temperatures, threshhold)
                 *
                 * 
                 */
                //    1. the logger
                 
                    //  function loggers<T>(array: T[]): void {
                    //  array.forEach((element) => console.log(element));
                    //  }
  
                //     2. the converter
                    //   const toCelsius = (fahrenheitTemp: number[]): number[] => {
                    //    return fahrenheitTemp.map((f) => (f - 32) * (5 / 9));
                    //  }
  
  
                //     3. the filter
                    //  const HottestDays = (temperaturee: number[], threshold: number): void => {
                    //  return temperatures.filter((temp) => temp > threshold);
           
                    //  }
  
  
                //     4. The Final Function 
                    //  const logHottestDays = (temperatures: number[], threshold: number): void => {
                    //   const hotFahrenheit = HottestDays(temperatures, threshold);
                    //     const hotCelsius = toCelsius(hotFahrenheit);
                    //  }