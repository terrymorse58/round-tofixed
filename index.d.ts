declare module "index" {
    export = roundToFixed;
    /**
     * round number `x` to `digits` number of digits after decimal point
     * @param {number} val
     * @param {number} [digits=0] - positive integer
     * @return {number}
     */
    function roundToFixed(val: number, digits?: number): number;
    namespace roundToFixed {
        export { Float };
    }
    /**
     * floating point object
     */
    type Float = {
        /**
         * - the mantissa
         */
        mant: number;
        /**
         * - the exponent
         */
        exp: number;
    };
}
//# sourceMappingURL=index.d.ts.map