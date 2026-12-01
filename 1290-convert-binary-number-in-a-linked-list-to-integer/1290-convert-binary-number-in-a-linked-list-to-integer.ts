/**
 * Definition for singly-linked list.
 * class ListNode {
 *     val: number
 *     next: ListNode | null
 *     constructor(val?: number, next?: ListNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.next = (next===undefined ? null : next)
 *     }
 * }
 */

function getDecimalValue(head: ListNode | null): number {
    let str = ''
    while (head) {
        str += head.val.toString();
        head = head.next;
    }
    console.log(str);
    const result = parseInt(str, 2);
    return result;
};